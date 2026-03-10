import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Session } from '../entities/session.entity';
import { Game } from '../entities/game.entity';
import { User } from '../../auth/entities/user.entity';
import { SessionService } from './session.service';
import { SessionController } from './session.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Session, Game, User])],
    providers: [SessionService],
    controllers: [SessionController],
})
export class SessionModule {}