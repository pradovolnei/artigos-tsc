import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ArticlesModule } from './articles/articles.module';

@Module({
  imports: [
    // Configura o ConfigModule para ler o .env na raiz
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    // Configura o TypeOrmModule para a conexão MySQL
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT, 10),
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      autoLoadEntities: true, // Carrega automaticamente as entidades
      synchronize: false, // **IMPORTANTE:** Usaremos Migrations/Seeds, não sincronização automática em produção.
    }),
    AuthModule,
    UsersModule,
    ArticlesModule,
    // Outros módulos...
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}