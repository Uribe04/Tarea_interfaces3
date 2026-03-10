import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { Session } from '../entities/session.entity';
import { Game } from '../entities/game.entity';
import { User } from '../../auth/entities/user.entity';
import { CreateSessionDto } from './dto/create-session-dto';
import { UpdateSessionDto } from './dto/update-session-dto';
import { ReadSessionDto } from './dto/read-session-dto';
import { DeleteSessionDto } from './dto/delete-session-dto';

@Injectable()
export class SessionService {
    constructor(
        @InjectRepository(Session)
        private readonly sessionRepository: Repository<Session>,
        @InjectRepository(Game)
        private readonly gameRepository: Repository<Game>,
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) {}

    findAll(): Promise<ReadSessionDto[]> {
        return this.sessionRepository.find({ relations: ['game', 'host'] });
    }

    findById(id: number): Promise<ReadSessionDto> {
        return this.sessionRepository.findOneOrFail({ where: { id }, relations: ['game', 'host'] });
    }

    async create(createSessionDto: CreateSessionDto): Promise<ReadSessionDto> {
        const game = await this.gameRepository.findOneBy({ id: createSessionDto.gameId });
        const host = await this.userRepository.findOneBy({ id: createSessionDto.hostId });
        if (!game || !host) {
            throw new Error('Game or Host not found');
        }
        const newSession = this.sessionRepository.create({
            ...createSessionDto,
            game,
            host,
        });
        return this.sessionRepository.save(newSession);
    }

    async update(id: number, updateSessionDto: UpdateSessionDto): Promise<ReadSessionDto> {
        const session = await this.findById(id);
        if (updateSessionDto.gameId) {
            const game = await this.gameRepository.findOneBy({ id: updateSessionDto.gameId });
            if (!game) throw new Error('Game not found');
            session.game = game;
        }
        if (updateSessionDto.hostId) {
            const host = await this.userRepository.findOneBy({ id: updateSessionDto.hostId });
            if (!host) throw new Error('Host not found');
            session.host = host;
        }
        Object.assign(session, updateSessionDto);
        return this.sessionRepository.save(session);
    }

    async remove(id: number): Promise<DeleteSessionDto> {
        await this.sessionRepository.delete(id);
        return { id };
    }
}
