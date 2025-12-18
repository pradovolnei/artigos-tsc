import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

// O payload deve incluir o nível de permissão
export interface JwtPayload {
  sub: number; // userId
  email: string;
  permissionName: string; // 'Admin', 'Editor', 'Reader'
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET'),
    });
  }

  // Este método é chamado após o token ser validado
  async validate(payload: JwtPayload) {
    return { userId: payload.sub, email: payload.email, permission: payload.permissionName };
  }
}