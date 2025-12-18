import { UpdateUserDto } from './dto/update-user.dto';
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  // Retorna o usuário com a senha (usado apenas no login/validação)
  async findOneByEmailWithPassword(email: string): Promise<User | undefined> {
    return this.usersRepository.findOne({ 
      where: { email },
      relations: ['permission'], // Necessário para pegar o nome da permissão no JWT
      select: ['id', 'name', 'email', 'password', 'permissionId'], // Garante que a senha seja selecionada
    });
  }

  // Cria um novo usuário
  async create(createUserDto: CreateUserDto, creatorPermissionName: string): Promise<User> {
    // Regra: Somente Admin pode criar outros usuários (ou Editors podem ter permissão específica, mas seguindo o enunciado: Admin administra usuários)
    if (creatorPermissionName !== 'Admin') {
        throw new BadRequestException('Apenas usuários Admin podem cadastrar novos usuários.');
    }

    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    const newUser = this.usersRepository.create({
        ...createUserDto,
        password: hashedPassword,
    });

    // NOTA: O DTO deve receber o permissionId, ou você deve buscar a permissão pelo nome.
    // Aqui assumimos que o DTO inclui o permissionId
    return this.usersRepository.save(newUser);
  }

  // ... findAll, findOne, update, remove (com a guarda RolesGuard no Controller)
}
