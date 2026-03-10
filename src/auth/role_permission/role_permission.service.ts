import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { RolePermission } from '../entities/role-permission.entity';
import { Role } from '../entities/role.entity';
import { Permission } from '../entities/permission.entity';

import { CreateRolePermissionDto } from './dto/create-role-permission-dto';
import { UpdateRolePermissionDto } from './dto/update-role-permission-dto';

@Injectable()
export class RolePermissionService {
    constructor(
        @InjectRepository(RolePermission)
        private readonly rolePermissionRepository: Repository<RolePermission>,
        @InjectRepository(Role)
        private readonly roleRepository: Repository<Role>,
        @InjectRepository(Permission)
        private readonly permissionRepository: Repository<Permission>,
    ) {}

    findAll(): Promise<RolePermission[]> {
        return this.rolePermissionRepository.find({ relations: ['role', 'permission'] });
    }

    findById(id: number): Promise<RolePermission> {
        return this.rolePermissionRepository.findOneOrFail({ where: { id }, relations: ['role', 'permission'] });
    }

    async create(createRolePermissionDto: CreateRolePermissionDto): Promise<RolePermission> {
        const role = await this.roleRepository.findOneBy({ id: createRolePermissionDto.roleId });
        const permission = await this.permissionRepository.findOneBy({ id: createRolePermissionDto.permissionId });
        if (!role || !permission) {
            throw new Error('Role or Permission not found');
        }
        const newRolePermission = this.rolePermissionRepository.create({
            role,
            permission,
        });
        return this.rolePermissionRepository.save(newRolePermission);
    }

    async update(id: number, updateRolePermissionDto: UpdateRolePermissionDto): Promise<RolePermission> {
        const rolePermission = await this.findById(id);
        if ((updateRolePermissionDto as any).roleId) {
            const role = await this.roleRepository.findOneBy({ id: (updateRolePermissionDto as any).roleId });
            if (!role) throw new Error('Role not found');
            rolePermission.role = role;
        }
        if ((updateRolePermissionDto as any).permissionId) {
            const permission = await this.permissionRepository.findOneBy({
                id: (updateRolePermissionDto as any).permissionId,
            });
            if (!permission) throw new Error('Permission not found');
            rolePermission.permission = permission;
        }
        return this.rolePermissionRepository.save(rolePermission);
    }
}
