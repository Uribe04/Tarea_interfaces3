import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { Role } from '../entities/role.entity';

import { CreateRoleDto } from './dto/create-role-dto';
import { UpdateRoleDto } from './dto/update-role-dto';

@Injectable()
export class RolesService {
    constructor(
        @InjectRepository(Role)
        private readonly roleRepository: Repository<Role>,
    ) {}

    findAll(): Promise<Role[]> {
        return this.roleRepository.find();
    }

    findById(id: number): Promise<Role> {
        return this.roleRepository.findOneOrFail({ where: { id } });
    }

    async create(createRoleDto: CreateRoleDto): Promise<Role> {
        const newRole = this.roleRepository.create(createRoleDto);
        return this.roleRepository.save(newRole);
    }

    async update(id: number, updateRoleDto: UpdateRoleDto): Promise<Role> {
        await this.roleRepository.update(id, updateRoleDto);
        return this.roleRepository.findOneOrFail({ where: { id } });
    }
}
