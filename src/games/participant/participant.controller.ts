import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';

import { ParticipantService } from './participant.service';
import { CreateParticipantDto } from './dto/create-participant-dto';
import { UpdateParticipantDto } from './dto/update-participant-dto';
import { ReadParticipantDto } from './dto/read-participant-dto';
import { DeleteParticipantDto } from './dto/delete-participant-dto';

@Controller('participants')
export class ParticipantController {
    constructor(private readonly participantService: ParticipantService) {}

    @Get()
    findAll(): Promise<ReadParticipantDto[]> {
        return this.participantService.findAll();
    }

    @Get(':id')
    findById(@Param('id') id: string): Promise<ReadParticipantDto> {
        return this.participantService.findById(+id);
    }

    @Post()
    create(@Body() createParticipantDto: CreateParticipantDto): Promise<ReadParticipantDto> {
        return this.participantService.create(createParticipantDto);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() updateParticipantDto: UpdateParticipantDto): Promise<ReadParticipantDto> {
        return this.participantService.update(+id, updateParticipantDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string): Promise<DeleteParticipantDto> {
        return this.participantService.remove(+id);
    }
}