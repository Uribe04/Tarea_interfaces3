import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { User } from '../entities/user.entity';
import { RolesService } from '../roles/roles.service';

import { CreateUserDto } from './dto/create-user-dto';
import { UpdateUserDto } from './dto/update-user-dto';
import { ReadUserDto } from './dto/read-user-dto';
import { DeleteUserDto } from './dto/delete-user-dto';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        private readonly rolesService: RolesService,
    ) {}

    findAll(): Promise<ReadUserDto[]> {
        return this.userRepository.find();
    }

    async update(id: number, updateUserDto: UpdateUserDto): Promise<ReadUserDto> {
        await this.userRepository.update(id, updateUserDto);
        return this.userRepository.findOneOrFail({ where: { id } });
    }

    async remove(id: number): Promise<DeleteUserDto> {
        await this.userRepository.delete(id);
        return { id };
    }

    async create(createUserDto: CreateUserDto): Promise<ReadUserDto> {
        const role = await this.rolesService.findByName(createUserDto.roleName);
        if (!role) {
            throw new Error('Role not found');
        }

        const newUser = this.userRepository.create({
            ...createUserDto,
            role,
        });

        return this.userRepository.save(newUser);
    }

    findById(id: number): Promise<ReadUserDto> {
        return this.userRepository.findOneOrFail({ where: { id } });
    }
}
