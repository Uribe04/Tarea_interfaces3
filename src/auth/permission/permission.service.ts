import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { Permission } from '../entities/permission.entity';

import { CreatePermissionDto } from './dto/create-permission-dto';
import { UpdatePermissionDto } from './dto/update-permission-dto';

@Injectable()
export class PermissionService {
    constructor(
        @InjectRepository(Permission)
        private readonly permissionRepository: Repository<Permission>,
    ) {}

    findAll(): Promise<Permission[]> {
        return this.permissionRepository.find();
    }

    findById(id: number): Promise<Permission> {
        return this.permissionRepository.findOneOrFail({ where: { id } });
    }

    async create(createPermissionDto: CreatePermissionDto): Promise<Permission> {
        const newPermission = this.permissionRepository.create(createPermissionDto);
        return this.permissionRepository.save(newPermission);
    }

    async update(id: number, updatePermissionDto: UpdatePermissionDto): Promise<Permission> {
        await this.permissionRepository.update(id, updatePermissionDto);
        return this.permissionRepository.findOneOrFail({ where: { id } });
    }
}
