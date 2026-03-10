import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { Participant } from '../entities/participant.entity';
import { Session } from '../entities/session.entity';
import { User } from '../../auth/entities/user.entity';
import { CreateParticipantDto } from './dto/create-participant-dto';
import { UpdateParticipantDto } from './dto/update-participant-dto';

@Injectable()
export class ParticipantService {
    constructor(
        @InjectRepository(Participant)
        private readonly participantRepository: Repository<Participant>,
        @InjectRepository(Session)
        private readonly sessionRepository: Repository<Session>,
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) {}

    findAll(): Promise<Participant[]> {
        return this.participantRepository.find({ relations: ['session', 'user'] });
    }

    findById(id: number): Promise<Participant> {
        return this.participantRepository.findOneOrFail({ where: { id }, relations: ['session', 'user'] });
    }

    async create(createParticipantDto: CreateParticipantDto): Promise<CreateParticipantDto> {
        const session = await this.sessionRepository.findOneBy({ id: createParticipantDto.sessionId });
        const user = await this.userRepository.findOneBy({ id: createParticipantDto.userId });
        if (!session || !user) {
            throw new Error('Session or User not found');
        }
        const newParticipant = this.participantRepository.create({
            ...createParticipantDto,
            session,
            user,
        });
        return this.participantRepository.save(newParticipant);
    }

    async update(id: number, updateParticipantDto: UpdateParticipantDto): Promise<CreateParticipantDto> {
        const participant = await this.findById(id);
        if (updateParticipantDto.sessionId) {
            const session = await this.sessionRepository.findOneBy({ id: updateParticipantDto.sessionId });
            if (!session) throw new Error('Session not found');
            participant.session = session;
        }
        if (updateParticipantDto.userId) {
            const user = await this.userRepository.findOneBy({ id: updateParticipantDto.userId });
            if (!user) throw new Error('User not found');
            participant.user = user;
        }
        Object.assign(participant, updateParticipantDto);
        return this.participantRepository.save(participant);
    }
}
