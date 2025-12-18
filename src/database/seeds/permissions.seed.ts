import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import { Permission } from '../../permissions/permission.entity';
import { User } from '../../users/user.entity';
import * as bcrypt from 'bcrypt';

export default class PermissionsSeed implements Seeder {
  public async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    const permissionRepository = dataSource.getRepository(Permission);
    const userRepository = dataSource.getRepository(User);

    // 1. Criar permissões
    const adminPerm = await permissionRepository.save({
      name: 'Admin',
      description: 'Permissão para administrar artigos e usuários. Ações: Ler, Criar, Editar e Apagar artigos e usuários.',
    });
    const editorPerm = await permissionRepository.save({
      name: 'Editor',
      description: 'Permissão para administrar artigos. Ações: Ler, Criar, Editar e Apagar artigos.',
    });
    const readerPerm = await permissionRepository.save({
      name: 'Reader',
      description: 'Permissão para apenas ler artigos. Ações: Ler artigos.',
    });

    // 2. Criar usuário root (Admin)
    const hashedPassword = await bcrypt.hash('admin123', 10); // Senha padrão
    await userRepository.save({
      name: 'Root Admin',
      email: 'admin@system.com',
      password: hashedPassword,
      permissionId: adminPerm.id,
    });
  }
}