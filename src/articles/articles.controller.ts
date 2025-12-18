
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ArticlesService } from './articles.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { GetUser } from '../auth/decorators/get-user.decorator';

@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('articles')
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  // Criação: Admin e Editor
  @Post()
  @Roles('Admin', 'Editor') 
  create(@Body() createArticleDto: CreateArticleDto, @GetUser() user: any) {
    // Passa o ID do autor, que veio do token
    return this.articlesService.create(createArticleDto, user.userId);
  }

  // Leitura de todos: Admin, Editor e Reader
  @Get()
  @Roles('Admin', 'Editor', 'Reader') 
  findAll() {
    return this.articlesService.findAll();
  }

  // Leitura de um: Admin, Editor e Reader
  @Get(':id')
  @Roles('Admin', 'Editor', 'Reader') 
  findOne(@Param('id') id: string) {
    return this.articlesService.findOne(+id);
  }

  // Edição: Admin e Editor (e deve ser o autor ou Admin - lógica no service)
  @Patch(':id')
  @Roles('Admin', 'Editor')
  update(@Param('id') id: string, @Body() updateArticleDto: UpdateArticleDto, @GetUser() user: any) {
    return this.articlesService.update(+id, updateArticleDto, user.userId, user.permission);
  }

  // Exclusão: Admin e Editor (e deve ser o autor ou Admin - lógica no service)
  @Delete(':id')
  @Roles('Admin', 'Editor')
  remove(@Param('id') id: string, @GetUser() user: any) {
    return this.articlesService.remove(+id, user.userId, user.permission);
  }
}
