import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';

import { RolePermissionService } from './role_permission.service';
import { CreateRolePermissionDto } from './dto/create-role-permission-dto';
import { UpdateRolePermissionDto } from './dto/update-role-permission-dto';
import { ReadRolePermissionDto } from './dto/read-role-permission-dto';
import { DeleteRolePermissionDto } from './dto/delete-role-permission-dto';

@Controller('role-permissions')
export class RolePermissionController {
    constructor(private readonly rolePermissionService: RolePermissionService) {}

    @Get()
    findAll(): Promise<ReadRolePermissionDto[]> {
        return this.rolePermissionService.findAll();
    }

    @Get(':id')
    findById(@Param('id') id: string): Promise<ReadRolePermissionDto> {
        return this.rolePermissionService.findById(+id);
    }

    @Post()
    create(@Body() createRolePermissionDto: CreateRolePermissionDto): Promise<ReadRolePermissionDto> {
        return this.rolePermissionService.create(createRolePermissionDto);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() updateRolePermissionDto: UpdateRolePermissionDto): Promise<ReadRolePermissionDto> {
        return this.rolePermissionService.update(+id, updateRolePermissionDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string): Promise<DeleteRolePermissionDto> {
        return this.rolePermissionService.remove(+id);
    }
}