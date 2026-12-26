import { CanActivate, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Env } from '../config/env.validation';

/**
 * Keeps the demo plan upgrade to local development.
 *
 * The route changes an organization's plan without taking payment, so every
 * other environment answers 404. Admins change plans through
 * PATCH /admin/organizations/:id/plan, which checks the role and is audited.
 */
@Injectable()
export class DemoUpgradeGuard implements CanActivate {
  constructor(private readonly config: ConfigService<Env, true>) {}

  canActivate(): boolean {
    if (this.config.get('NODE_ENV', { infer: true }) !== 'development') {
      throw new NotFoundException();
    }
    return true;
  }
}
