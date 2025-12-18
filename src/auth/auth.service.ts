import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { JwtPayload } from './strategies/jwt.strategy';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  // Valida o usuário e a senha
  async validateUser(email: string, pass: string): Promise<any> {
    // FindOne com select: true para a senha
    const user = await this.usersService.findOneByEmailWithPassword(email);

    if (user && (await bcrypt.compare(pass, user.password))) {
      // Remove a senha para o retorno, se necessário, mas o DTO de login
      // geralmente não retorna o objeto User
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  // Rota para o login
  async login(loginDto: LoginDto) {
    const user = await this.validateUser(loginDto.email, loginDto.password);
    if (!user) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    // O payload do token inclui o nível de permissão
    const payload: JwtPayload = { 
      sub: user.id, 
      email: user.email, 
      permissionName: user.permission.name 
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}