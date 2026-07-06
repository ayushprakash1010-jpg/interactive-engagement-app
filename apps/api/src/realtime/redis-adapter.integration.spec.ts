// apps/api/src/realtime/redis-adapter.integration.spec.ts
/**
 * Sprint 8 — Cross-instance broadcast integration test.
 *
 * Verifies that the Socket.IO Redis adapter correctly fans broadcasts out
 * to clients connected to a DIFFERENT API instance. Without this, a host
 * and a participant landing on separate Fly.io machines would not receive
 * each other's events.
 *
 * Strategy:
 *   - Spin up two minimal NestJS apps on different ports, both sharing the
 *     SAME ioredis client (we use a real Redis connection via REDIS_URL, or
 *     skip cleanly if Redis isn't available in this environment).
 *   - Connect socket clientA to instance 1, clientB to instance 2.
 *   - Broadcast a room-scoped event from instance 1.
 *   - Assert clientB (on instance 2) receives it within the latency budget.
 *
 * Run:
 *   REDIS_URL=redis://localhost:6379 pnpm --filter @iep/api test:int
 *
 * The test skips automatically when REDIS_URL is not set so CI never fails
 * in environments without Redis.
 */

import { NestFactory } from '@nestjs/core';
import { Module } from '@nestjs/common';
import { IoAdapter } from '@nestjs/platform-socket.io';
import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  OnGatewayInit,
} from '@nestjs/websockets';
import { createAdapter } from '@socket.io/redis-adapter';
import Redis from 'ioredis';
import { io as ioc, type Socket as ClientSocket } from 'socket.io-client';
import type { Server, ServerOptions } from 'socket.io';
import type { INestApplicationContext } from '@nestjs/common';

// ── Minimal test gateway ──────────────────────────────────────────────────────

const TEST_ROOM = 'integration-test-room';
const TEST_EVENT = 'test:broadcast';

@WebSocketGateway({ cors: true })
class TestGateway implements OnGatewayInit {
  @WebSocketServer() server!: Server;

  afterInit(): void { /* no-op */ }

  @SubscribeMessage('join-room')
  handleJoin(@MessageBody() _payload: unknown, client: import('socket.io').Socket): void {
    void client.join(TEST_ROOM);
    client.emit('joined');
  }

  broadcastToRoom(data: unknown): void {
    this.server.to(TEST_ROOM).emit(TEST_EVENT, data);
  }
}

@Module({ providers: [TestGateway], exports: [TestGateway] })
class TestModule {}

// ── Redis-backed adapter (shared between the two instances) ───────────────────

class TestRedisAdapter extends IoAdapter {
  private adapterCtor?: ReturnType<typeof createAdapter>;

  constructor(app: INestApplicationContext, pubClient: Redis, subClient: Redis) {
    super(app);
    this.adapterCtor = createAdapter(pubClient, subClient);
  }

  createIOServer(port: number, options?: ServerOptions): Server {
    const srv: Server = super.createIOServer(port, { ...options, cors: { origin: '*' } });
    if (this.adapterCtor) srv.adapter(this.adapterCtor);
    return srv;
  }
}

// ── Helpers ───────────────────────────────────────────────────────────────────

async function buildInstance(
  port: number,
  pub: Redis,
  sub: Redis,
): Promise<{ app: Awaited<ReturnType<typeof NestFactory.create>>; gateway: TestGateway }> {
  const app = await NestFactory.create(TestModule, { logger: false });
  const adapter = new TestRedisAdapter(app, pub, sub.duplicate());
  app.useWebSocketAdapter(adapter);
  await app.listen(port);
  const gateway = app.get(TestGateway);
  return { app, gateway };
}

function connectClient(port: number): Promise<ClientSocket> {
  return new Promise((resolve, reject) => {
    const c = ioc(`http://localhost:${port}`, { transports: ['websocket'] });
    c.once('connect', () => resolve(c));
    c.once('connect_error', reject);
  });
}

function waitForEvent<T>(socket: ClientSocket, event: string, timeoutMs = 2000): Promise<T> {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error(`Timeout waiting for "${event}"`)), timeoutMs);
    socket.once(event, (data: T) => {
      clearTimeout(t);
      resolve(data);
    });
  });
}

// ── Test suite ────────────────────────────────────────────────────────────────

const REDIS_URL = process.env['REDIS_URL'];

// eslint-disable-next-line jest/valid-describe-callback
const describeOrSkip = REDIS_URL ? describe : describe.skip;

describeOrSkip('Socket.IO Redis adapter — cross-instance broadcast', () => {
  let pub: Redis;
  let sub: Redis;
  let app1: Awaited<ReturnType<typeof NestFactory.create>>;
  let app2: Awaited<ReturnType<typeof NestFactory.create>>;
  let gateway1: TestGateway;
  let clientA: ClientSocket;
  let clientB: ClientSocket;

  const PORT_1 = 19_001;
  const PORT_2 = 19_002;

  beforeAll(async () => {
    pub = new Redis(REDIS_URL!, { lazyConnect: false, maxRetriesPerRequest: 1 });
    sub = new Redis(REDIS_URL!, { lazyConnect: false, maxRetriesPerRequest: 1 });

    ({ app: app1, gateway: gateway1 } = await buildInstance(PORT_1, pub, sub));
    ({ app: app2 } = await buildInstance(PORT_2, pub, sub));

    // Connect each client to its own instance.
    clientA = await connectClient(PORT_1);
    clientB = await connectClient(PORT_2);

    // Both clients join the shared room (via their respective instances).
    const joinedA = waitForEvent(clientA, 'joined');
    const joinedB = waitForEvent(clientB, 'joined');
    clientA.emit('join-room', {});
    clientB.emit('join-room', {});
    await Promise.all([joinedA, joinedB]);
    // Small settle delay to ensure room membership propagates through Redis.
    await new Promise((r) => setTimeout(r, 100));
  }, 15_000);

  afterAll(async () => {
    clientA?.disconnect();
    clientB?.disconnect();
    await app1?.close();
    await app2?.close();
    await pub?.quit();
    await sub?.quit();
  });

  it('delivers a broadcast from instance 1 to a client on instance 2', async () => {
    const payload = { hello: 'cross-instance', ts: Date.now() };
    const received = waitForEvent<typeof payload>(clientB, TEST_EVENT);

    // Broadcast FROM instance 1 — clientB is on instance 2.
    gateway1.broadcastToRoom(payload);

    const data = await received;
    expect(data).toMatchObject({ hello: 'cross-instance' });
  }, 5_000);

  it('also delivers to a client on the same instance', async () => {
    const payload = { hello: 'same-instance', ts: Date.now() };
    const received = waitForEvent<typeof payload>(clientA, TEST_EVENT);

    gateway1.broadcastToRoom(payload);

    const data = await received;
    expect(data).toMatchObject({ hello: 'same-instance' });
  }, 5_000);

  it('completes within the 1 s broadcast latency budget', async () => {
    const start = Date.now();
    const received = waitForEvent(clientB, TEST_EVENT, 1_000);
    gateway1.broadcastToRoom({ latency: true });
    await received;
    expect(Date.now() - start).toBeLessThan(1_000);
  }, 3_000);
});
