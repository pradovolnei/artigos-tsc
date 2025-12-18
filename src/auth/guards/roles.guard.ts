import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // 1. Obter as permissões requeridas (@Roles() decorator)
    const requiredRoles = this.reflector.get<string[]>(
      'roles',
      context.getHandler(),
    );
    if (!requiredRoles) {
      return true; // Se não houver decorator @Roles, permite
    }

    // 2. Obter o usuário (adicionado pelo JwtStrategy)
    const request = context.switchToHttp().getRequest();
    const user = request.user; // { userId, email, permission: 'Admin' }

    if (!user || !user.permission) {
      throw new UnauthorizedException('Usuário não autenticado ou sem permissão.');
    }

    // 3. Verificar se a permissão do usuário está na lista de requeridas
    const hasRole = requiredRoles.includes(user.permission);

    if (!hasRole) {
      // O usuário autenticou, mas não tem a permissão necessária
      throw new UnauthorizedException(`Acesso negado. Permissões necessárias: ${requiredRoles.join(', ')}`);
    }

    return hasRole;
  }
}