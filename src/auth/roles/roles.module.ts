import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Role } from '../entities/role.entity';

import { RolesService } from './roles.service';
import { RolesController } from './roles.controller';

@Module({
    providers: [RolesService],
    controllers: [RolesController],
    imports: [TypeOrmModule.forFeature([Role])],
    exports: [RolesService],
})
export class RolesModule {}
