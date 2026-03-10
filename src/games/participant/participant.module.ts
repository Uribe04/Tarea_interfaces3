import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Participant } from '../entities/participant.entity';
import { Session } from '../entities/session.entity';
import { User } from '../../auth/entities/user.entity';
import { ParticipantService } from './participant.service';
import { ParticipantController } from './participant.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Participant, Session, User])],
    providers: [ParticipantService],
    controllers: [ParticipantController],
})
export class ParticipantModule {}