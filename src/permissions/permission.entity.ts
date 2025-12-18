import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { User } from '../users/user.entity';

@Entity('permissions')
export class Permission {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string; // Ex: 'Admin', 'Editor', 'Reader'

  @Column()
  description: string;

  @OneToMany(() => User, user => user.permission)
  users: User[];
}