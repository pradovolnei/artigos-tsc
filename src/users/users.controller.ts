import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';
import { GetUser } from '../../auth/decorators/get-user.decorator';

// Todos os endpoints de users são protegidos (requer autenticação JWT)
@UseGuards(AuthGuard('jwt'), RolesGuard) 
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // Cadastro: Apenas Admin pode criar usuários.
  @Post()
  @Roles('Admin')
  create(@Body() createUserDto: CreateUserDto, @GetUser() user: any) {
    // A lógica de permissão mais fina está no service, mas o guard já bloqueia não-Admins.
    return this.usersService.create(createUserDto, user.permission);
  }

  // Leitura de todos: Apenas Admin pode ler todos.
  @Get()
  @Roles('Admin')
  findAll() {
    return this.usersService.findAll();
  }

  // Edição: Apenas Admin pode editar usuários.
  @Patch(':id')
  @Roles('Admin')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(+id, updateUserDto);
  }

  // Exclusão: Apenas Admin pode excluir usuários.
  @Delete(':id')
  @Roles('Admin')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }

  // Leitura de um: Pode ser Admin ou o próprio usuário (lógica mais complexa no service).
  @Get(':id')
  @Roles('Admin', 'Editor', 'Reader') // Todos podem, mas a validação de quem está buscando deve ser feita.
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }
}