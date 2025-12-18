import { createParamDecorator, ExecutionContext } from '@nestjs/common';

// Retorna o objeto de usuário anexado pelo JwtStrategy
export const GetUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);