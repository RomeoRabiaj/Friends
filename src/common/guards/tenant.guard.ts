import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';

@Injectable()
export class TenantGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    // Public routes may not have user
    if (!user) {
      return true;
    }

    // Super admins can access any tenant
    if (user.role === 'SUPER_ADMIN') {
      return true;
    }

    // Regular users must have a tenantId
    if (!user.tenantId) {
      throw new ForbiddenException('No tenant context available');
    }

    // Attach tenantId to request for downstream use
    request.tenantId = user.tenantId;

    return true;
  }
}