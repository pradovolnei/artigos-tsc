import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Permission } from '../permissions/permission.entity';
import { Article } from '../articles/article.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  // Armazena o hash da senha
  @Column({ select: false }) // Não retorna a senha em consultas padrão
  password: string;

  @Column()
  permissionId: number; // Chave estrangeira para Permission

  @ManyToOne(() => Permission, permission => permission.users)
  @JoinColumn({ name: 'permissionId' })
  permission: Permission;

  @OneToMany(() => Article, article => article.author)
  articles: Article[];
}