import { Controller, Get, Param } from '@nestjs/common';

import { ParticipantService } from './participant.service';
import { CreateParticipantDto } from './dto/create-participant-dto';
import { UpdateParticipantDto } from './dto/update-participant-dto';
import { Participant } from '../entities/participant.entity';

@Controller('participants')
export class ParticipantController {
    constructor(private readonly participantService: ParticipantService) {}

    @Get()
    findAll(): Promise<Participant[]> {
        return this.participantService.findAll();
    }

    @Get(':id')
    findById(@Param('id') id: string): Promise<Participant> {
        return this.participantService.findById(+id);
    }
}
