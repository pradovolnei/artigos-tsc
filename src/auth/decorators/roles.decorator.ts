import { SetMetadata } from '@nestjs/common';

// Constante para a chave de metadata
export const ROLES_KEY = 'roles';

// Decorator para definir quais permissões podem acessar a rota
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);