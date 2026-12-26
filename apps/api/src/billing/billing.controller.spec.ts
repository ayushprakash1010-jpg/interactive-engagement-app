import { INestApplication, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { BillingController } from './billing.controller';
import { EntitlementService } from './entitlement.service';
import { SubscriptionService } from './subscription.service';

const ORG_ID = '64b7f0c2a1b2c3d4e5f60718';

// The first request loads the HTTP stack, which is slow when suites run in parallel.
jest.setTimeout(20_000);

describe('BillingController', () => {
  let app: INestApplication;
  const assignPlanToOrg = jest.fn();
  const invalidateCache = jest.fn();
  const getRichEntitlements = jest.fn().mockResolvedValue({ plan: 'basic' });

  async function start(nodeEnv: string, role: string | null = 'host') {
    const moduleRef = await Test.createTestingModule({
      controllers: [BillingController],
      providers: [
        { provide: ConfigService, useValue: { get: () => nodeEnv } },
        { provide: SubscriptionService, useValue: { assignPlanToOrg } },
        { provide: EntitlementService, useValue: { getRichEntitlements, invalidateCache } },
      ],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({
        canActivate: (context: { switchToHttp(): { getRequest(): Record<string, unknown> } }) => {
          if (!role) throw new UnauthorizedException();
          context.switchToHttp().getRequest().user = { id: 'u1', role, organizationId: ORG_ID };
          return true;
        },
      })
      .compile();
    app = moduleRef.createNestApplication();
    await app.init();
    return request(app.getHttpServer());
  }

  beforeEach(() => jest.clearAllMocks());
  afterEach(() => app.close());

  describe('POST /billing/upgrade-mock', () => {
    it.each([
      ['production', 'host'],
      ['production', 'admin'],
      ['test', 'host'],
    ])('answers 404 and changes nothing in %s for a signed-in %s', async (nodeEnv, role) => {
      const http = await start(nodeEnv, role);
      await http.post('/billing/upgrade-mock').send({ plan: 'enterprise' }).expect(404);
      expect(assignPlanToOrg).not.toHaveBeenCalled();
      expect(invalidateCache).not.toHaveBeenCalled();
    });

    it('still switches the plan in local development', async () => {
      const http = await start('development');
      await http.post('/billing/upgrade-mock').send({ plan: 'basic' }).expect(201);
      expect(assignPlanToOrg).toHaveBeenCalledWith(ORG_ID, 'basic', expect.any(String));
      expect(invalidateCache).toHaveBeenCalledWith(ORG_ID);
    });

    it('rejects an unknown plan in local development', async () => {
      const http = await start('development');
      await http.post('/billing/upgrade-mock').send({ plan: 'gold' }).expect(400);
      expect(assignPlanToOrg).not.toHaveBeenCalled();
    });

    it('still needs a signed-in user in local development', async () => {
      const http = await start('development', null);
      await http.post('/billing/upgrade-mock').send({ plan: 'basic' }).expect(401);
      expect(assignPlanToOrg).not.toHaveBeenCalled();
    });
  });

  it('GET /billing/entitlements keeps working in production', async () => {
    const http = await start('production');
    await http.get('/billing/entitlements').expect(200, { plan: 'basic' });
    expect(getRichEntitlements).toHaveBeenCalledWith(ORG_ID);
  });
});
