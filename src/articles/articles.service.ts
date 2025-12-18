import { Injectable } from '@nestjs/common';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';


@Injectable()
export class ArticlesService {
  constructor(
    @InjectRepository(Article)
    private articlesRepository: Repository<Article>,
  ) {}

  // Cria artigo, vinculando o autor
  async create(createArticleDto: CreateArticleDto, authorId: number): Promise<Article> {
    const newArticle = this.articlesRepository.create({
        ...createArticleDto,
        authorId, // Vincula o ID do autor
    });
    return this.articlesRepository.save(newArticle);
  }

  // Corrigindo o erro: Propriedade 'findAll' não existe [cite: 10]
  async findAll(): Promise<Article[]> {
    return this.articlesRepository.find({ relations: ['author'] });
  }

  // Corrigindo o erro: Propriedade 'findOne' não existe [cite: 10]
  async findOne(id: number): Promise<Article> {
    const article = await this.articlesRepository.findOne({ 
      where: { id }, 
      relations: ['author'] 
    });
    if (!article) {
      throw new NotFoundException(`Artigo com ID ${id} não encontrado.`);
    }
    return article;
  }

  // Lógica de update com verificação de permissão/autor
  async update(id: number, updateArticleDto: UpdateArticleDto, userId: number, userPermission: string): Promise<Article> {
    const article = await this.articlesRepository.findOne({ where: { id } });

    if (!article) {
      throw new NotFoundException(`Artigo com ID ${id} não encontrado.`);
    }

    // Somente o Admin ou o Autor do artigo pode editar
    if (userPermission !== 'Admin' && article.authorId !== userId) {
      throw new UnauthorizedException('Você só pode editar artigos que você criou.');
    }

    // ... lógica de atualização
    await this.articlesRepository.update(id, updateArticleDto);
    return this.articlesRepository.findOne({ where: { id } });
  }

  // Lógica de remoção com verificação de permissão/autor
  async remove(id: number, userId: number, userPermission: string): Promise<void> {
    const article = await this.articlesRepository.findOne({ where: { id } });

    if (!article) {
      throw new NotFoundException(`Artigo com ID ${id} não encontrado.`);
    }

    // Somente o Admin ou o Autor do artigo pode remover
    if (userPermission !== 'Admin' && article.authorId !== userId) {
      throw new UnauthorizedException('Você só pode excluir artigos que você criou.');
    }

    await this.articlesRepository.delete(id);
  }

  // ... findAll, findOne
}
