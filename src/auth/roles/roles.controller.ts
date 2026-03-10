import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';

import { RolesService } from './roles.service';
import { CreateRoleDto } from './dto/create-role-dto';
import { UpdateRoleDto } from './dto/update-role-dto';
import { ReadRoleDto } from './dto/read-role-dto';
import { DeleteRoleDto } from './dto/delete-role-dto';

@Controller('roles')
export class RolesController {
    constructor(private readonly rolesService: RolesService) {}

    @Get()
    findAll(): Promise<ReadRoleDto[]> {
        return this.rolesService.findAll();
    }

    @Get(':id')
    findById(@Param('id') id: string): Promise<ReadRoleDto> {
        return this.rolesService.findById(+id);
    }

    @Post()
    create(@Body() createRoleDto: CreateRoleDto): Promise<ReadRoleDto> {
        return this.rolesService.create(createRoleDto);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() updateRoleDto: UpdateRoleDto): Promise<ReadRoleDto> {
        return this.rolesService.update(+id, updateRoleDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string): Promise<DeleteRoleDto> {
        return this.rolesService.remove(+id);
    }
}
