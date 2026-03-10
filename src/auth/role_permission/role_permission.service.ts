import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { RolePermission } from '../entities/role-permission.entity';
import { Role } from '../entities/role.entity';
import { Permission } from '../entities/permission.entity';

import { CreateRolePermissionDto } from './dto/create-role-permission-dto';
import { UpdateRolePermissionDto } from './dto/update-role-permission-dto';
import { ReadRolePermissionDto } from './dto/read-role-permission-dto';
import { DeleteRolePermissionDto } from './dto/delete-role-permission-dto';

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

    findAll(): Promise<ReadRolePermissionDto[]> {
        return this.rolePermissionRepository.find({ relations: ['role', 'permission'] });
    }

    findById(id: number): Promise<ReadRolePermissionDto> {
        return this.rolePermissionRepository.findOneOrFail({ where: { id }, relations: ['role', 'permission'] });
    }

    async create(createRolePermissionDto: CreateRolePermissionDto): Promise<ReadRolePermissionDto> {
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

    async update(id: number, updateRolePermissionDto: UpdateRolePermissionDto): Promise<ReadRolePermissionDto> {
        const rolePermission = await this.findById(id);
        if (updateRolePermissionDto.roleId) {
            const role = await this.roleRepository.findOneBy({ id: updateRolePermissionDto.roleId });
            if (!role) throw new Error('Role not found');
            rolePermission.role = role;
        }
        if (updateRolePermissionDto.permissionId) {
            const permission = await this.permissionRepository.findOneBy({ id: updateRolePermissionDto.permissionId });
            if (!permission) throw new Error('Permission not found');
            rolePermission.permission = permission;
        }
        return this.rolePermissionRepository.save(rolePermission);
    }

    async remove(id: number): Promise<DeleteRolePermissionDto> {
        await this.rolePermissionRepository.delete(id);
        return { id };
    }
}
