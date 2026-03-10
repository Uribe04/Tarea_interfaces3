import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { Role } from '../entities/role.entity';

import { CreateRoleDto } from './dto/create-role-dto';
import { UpdateRoleDto } from './dto/update-role-dto';
import { ReadRoleDto } from './dto/read-role-dto';
import { DeleteRoleDto } from './dto/delete-role-dto';

@Injectable()
export class RolesService {
    constructor(
        @InjectRepository(Role)
        private readonly roleRepository: Repository<Role>,
    ) {}

    findAll(): Promise<ReadRoleDto[]> {
        return this.roleRepository.find();
    }

    findById(id: number): Promise<ReadRoleDto> {
        return this.roleRepository.findOneOrFail({ where: { id } });
    }

    findByName(name: string): Promise<ReadRoleDto> {
        return this.roleRepository.findOneOrFail({ where: { name } });
    }

    async create(createRoleDto: CreateRoleDto): Promise<ReadRoleDto> {
        const newRole = this.roleRepository.create(createRoleDto);
        return this.roleRepository.save(newRole);
    }

    async update(id: number, updateRoleDto: UpdateRoleDto): Promise<ReadRoleDto> {
        await this.roleRepository.update(id, updateRoleDto);
        return this.roleRepository.findOneOrFail({ where: { id } });
    }

    async remove(id: number): Promise<DeleteRoleDto> {
        await this.roleRepository.delete(id);
        return { id };
    }
}
