import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { Game } from '../entities/game.entity';
import { User } from '../../auth/entities/user.entity';
import { CreateGameDto } from './dto/create-game-dto';
import { UpdateGameDto } from './dto/update-game-dto';
import { ReadGameDto } from './dto/read-game-dto';
import { DeleteGameDto } from './dto/delete-game-dto';

@Injectable()
export class GameService {
    constructor(
        @InjectRepository(Game)
        private readonly gameRepository: Repository<Game>,
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) {}

    findAll(): Promise<ReadGameDto[]> {
        return this.gameRepository.find({ relations: ['createdBy'] });
    }

    findById(id: number): Promise<ReadGameDto> {
        return this.gameRepository.findOneOrFail({ where: { id }, relations: ['createdBy'] });
    }

    async create(createGameDto: CreateGameDto): Promise<ReadGameDto> {
        const createdBy = await this.userRepository.findOneBy({ id: createGameDto.createdById });
        if (!createdBy) {
            throw new Error('User not found');
        }
        const newGame = this.gameRepository.create({
            ...createGameDto,
            createdBy,
        });
        return this.gameRepository.save(newGame);
    }

    async update(id: number, updateGameDto: UpdateGameDto): Promise<ReadGameDto> {
        const game = await this.findById(id);
        if (updateGameDto.createdById) {
            const createdBy = await this.userRepository.findOneBy({ id: updateGameDto.createdById });
            if (!createdBy) throw new Error('User not found');
            game.createdBy = createdBy;
        }
        Object.assign(game, updateGameDto);
        return this.gameRepository.save(game);
    }

    async remove(id: number): Promise<DeleteGameDto> {
        await this.gameRepository.delete(id);
        return { id };
    }
}
