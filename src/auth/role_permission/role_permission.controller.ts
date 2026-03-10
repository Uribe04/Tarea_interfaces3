import { Controller, Get, Param } from '@nestjs/common';

import { RolePermissionService } from './role_permission.service';
import { CreateRolePermissionDto } from './dto/create-role-permission-dto';
import { UpdateRolePermissionDto } from './dto/update-role-permission-dto';
import { RolePermission } from '../entities/role-permission.entity';

@Controller('role-permissions')
export class RolePermissionController {
    constructor(private readonly rolePermissionService: RolePermissionService) {}

    @Get()
    findAll(): Promise<RolePermission[]> {
        return this.rolePermissionService.findAll();
    }

    @Get(':id')
    findById(@Param('id') id: string): Promise<RolePermission> {
        return this.rolePermissionService.findById(+id);
    }
}
