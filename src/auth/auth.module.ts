import { Module } from '@nestjs/common';

import { UserModule } from './user/user.module';
import { RolesModule } from './roles/roles.module';
import { PermissionModule } from './permission/permission.module';
import { RolePermissionModule } from './role_permission/role_permission.module';

@Module({
    imports: [UserModule, RolesModule, PermissionModule, RolePermissionModule],
})
export class AuthModule {}
