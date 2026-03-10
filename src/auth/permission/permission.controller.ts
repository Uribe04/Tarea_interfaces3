import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';

import { PermissionService } from './permission.service';
import { CreatePermissionDto } from './dto/create-permission-dto';
import { UpdatePermissionDto } from './dto/update-permission-dto';
import { ReadPermissionDto } from './dto/read-permission-dto';
import { DeletePermissionDto } from './dto/delete-permission-dto';

@Controller('permissions')
export class PermissionController {
    constructor(private readonly permissionService: PermissionService) {}

    @Get()
    findAll(): Promise<ReadPermissionDto[]> {
        return this.permissionService.findAll();
    }

    @Get(':id')
    findById(@Param('id') id: string): Promise<ReadPermissionDto> {
        return this.permissionService.findById(+id);
    }

    @Post()
    create(@Body() createPermissionDto: CreatePermissionDto): Promise<ReadPermissionDto> {
        return this.permissionService.create(createPermissionDto);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() updatePermissionDto: UpdatePermissionDto): Promise<ReadPermissionDto> {
        return this.permissionService.update(+id, updatePermissionDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string): Promise<DeletePermissionDto> {
        return this.permissionService.remove(+id);
    }
}
