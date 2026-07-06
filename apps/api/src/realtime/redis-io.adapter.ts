import { INestApplicationContext, Logger } from '@nestjs/common';
import { IoAdapter } from '@nestjs/platform-socket.io';
import { createAdapter } from '@socket.io/redis-adapter';
import type { ServerOptions, Server } from 'socket.io';
import { RedisService } from './redis.service';

/**
 * Socket.IO adapter wired to Redis pub/sub so broadcasts fan out across every
 * API instance — the basis for horizontal scaling of the realtime layer.
 *
 * Sprint 8 additions:
 *  - maxHttpBufferSize: limits incoming frame size to prevent OOM from oversized payloads.
 *  - pingTimeout / pingInterval: tuned so stale connections at 10k scale are shed quickly
 *    without flooding the heartbeat channel.
 */
export class RedisIoAdapter extends IoAdapter {
  private readonly logger = new Logger(RedisIoAdapter.name);
  private adapterConstructor?: ReturnType<typeof createAdapter>;

  constructor(
    app: INestApplicationContext,
    private readonly redis: RedisService,
    private readonly corsOrigin: string,
    /** Max incoming Socket.IO frame in bytes (default 64 KB). */
    private readonly maxHttpBufferSize: number = 64 * 1024,
  ) {
    super(app);
  }

  async connect(): Promise<void> {
    const { pubClient, subClient } = this.redis.getAdapterClients();
    await Promise.all([
      pubClient.status === 'ready' ? Promise.resolve() : pubClient.connect(),
      subClient.status === 'ready' ? Promise.resolve() : subClient.connect(),
    ]);
    this.adapterConstructor = createAdapter(pubClient, subClient);
    this.logger.log('Socket.IO Redis adapter connected');
  }

  createIOServer(port: number, options?: ServerOptions): Server {
    const server: Server = super.createIOServer(port, {
      ...options,
      cors: {
        origin: this.corsOrigin,
        credentials: true,
      },
      // Graceful degradation: fall back to HTTP long-polling when WS is blocked.
      transports: ['websocket', 'polling'],
      // Sprint 8: cap incoming frame size — prevents a single malicious client from
      // sending megabyte payloads and exhausting the event-loop memory.
      maxHttpBufferSize: this.maxHttpBufferSize,
      // Tuned for 10k-scale: shed dead sockets within 30 s (pingInterval + pingTimeout).
      // Default Socket.IO values (25 s interval + 20 s timeout = 45 s) are too slow
      // to reclaim fd slots when thousands of clients abruptly disconnect.
      pingInterval: 20_000,
      pingTimeout: 10_000,
    });
    if (this.adapterConstructor) {
      server.adapter(this.adapterConstructor);
    }
    return server;
  }
}

