import { Controller, Get, Param } from '@nestjs/common';

import { SessionService } from './session.service';
import { CreateSessionDto } from './dto/create-session-dto';
import { UpdateSessionDto } from './dto/update-session-dto';
import { Session } from '../entities/session.entity';

@Controller('sessions')
export class SessionController {
    constructor(private readonly sessionService: SessionService) {}

    @Get()
    findAll(): Promise<Session[]> {
        return this.sessionService.findAll();
    }

    @Get(':id')
    findById(@Param('id') id: string): Promise<Session> {
        return this.sessionService.findById(+id);
    }
}
