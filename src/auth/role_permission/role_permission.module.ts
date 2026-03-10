import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { RolePermission } from '../entities/role-permission.entity';
import { Role } from '../entities/role.entity';
import { Permission } from '../entities/permission.entity';
import { RolePermissionService } from './role_permission.service';
import { RolePermissionController } from './role_permission.controller';

@Module({
    imports: [TypeOrmModule.forFeature([RolePermission, Role, Permission])],
    providers: [RolePermissionService],
    controllers: [RolePermissionController],
})
export class RolePermissionModule {}