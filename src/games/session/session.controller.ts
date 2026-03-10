import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';

import { SessionService } from './session.service';
import { CreateSessionDto } from './dto/create-session-dto';
import { UpdateSessionDto } from './dto/update-session-dto';
import { ReadSessionDto } from './dto/read-session-dto';
import { DeleteSessionDto } from './dto/delete-session-dto';

@Controller('sessions')
export class SessionController {
    constructor(private readonly sessionService: SessionService) {}

    @Get()
    findAll(): Promise<ReadSessionDto[]> {
        return this.sessionService.findAll();
    }

    @Get(':id')
    findById(@Param('id') id: string): Promise<ReadSessionDto> {
        return this.sessionService.findById(+id);
    }

    @Post()
    create(@Body() createSessionDto: CreateSessionDto): Promise<ReadSessionDto> {
        return this.sessionService.create(createSessionDto);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() updateSessionDto: UpdateSessionDto): Promise<ReadSessionDto> {
        return this.sessionService.update(+id, updateSessionDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string): Promise<DeleteSessionDto> {
        return this.sessionService.remove(+id);
    }
}