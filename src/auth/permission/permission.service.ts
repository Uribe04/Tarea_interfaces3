import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { Permission } from '../entities/permission.entity';

import { CreatePermissionDto } from './dto/create-permission-dto';
import { UpdatePermissionDto } from './dto/update-permission-dto';
import { ReadPermissionDto } from './dto/read-permission-dto';
import { DeletePermissionDto } from './dto/delete-permission-dto';

@Injectable()
export class PermissionService {
    constructor(
        @InjectRepository(Permission)
        private readonly permissionRepository: Repository<Permission>,
    ) {}

    findAll(): Promise<ReadPermissionDto[]> {
        return this.permissionRepository.find();
    }

    findById(id: number): Promise<ReadPermissionDto> {
        return this.permissionRepository.findOneOrFail({ where: { id } });
    }

    async create(createPermissionDto: CreatePermissionDto): Promise<ReadPermissionDto> {
        const newPermission = this.permissionRepository.create(createPermissionDto);
        return this.permissionRepository.save(newPermission);
    }

    async update(id: number, updatePermissionDto: UpdatePermissionDto): Promise<ReadPermissionDto> {
        await this.permissionRepository.update(id, updatePermissionDto);
        return this.permissionRepository.findOneOrFail({ where: { id } });
    }

    async remove(id: number): Promise<DeletePermissionDto> {
        await this.permissionRepository.delete(id);
        return { id };
    }
}
