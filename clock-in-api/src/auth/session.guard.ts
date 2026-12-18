import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import type { Request } from 'express';
import { AuthService, type SessionUser } from './auth.service';

export type AuthenticatedRequest = Request & {
  currentUser: SessionUser;
};

@Injectable()
export class SessionGuard implements CanActivate {
  constructor(private readonly auth: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context
      .switchToHttp()
      .getRequest<AuthenticatedRequest>();

    request.currentUser = await this.auth.getSessionUser(
      request.session?.userId,
    );

    return true;
  }
}