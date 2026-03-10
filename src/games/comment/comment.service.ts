import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { Comment } from '../entities/comment.entity';
import { User } from '../../auth/entities/user.entity';
import { Game } from '../entities/game.entity';
import { CreateCommentDto } from './dto/create-comment-dto';
import { UpdateCommentDto } from './dto/update-comment-dto';
import { ReadCommentDto } from './dto/read-comment-dto';
import { DeleteCommentDto } from './dto/delete-comment-dto';

@Injectable()
export class CommentService {
    constructor(
        @InjectRepository(Comment)
        private readonly commentRepository: Repository<Comment>,
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        @InjectRepository(Game)
        private readonly gameRepository: Repository<Game>,
    ) {}

    findAll(): Promise<ReadCommentDto[]> {
        return this.commentRepository.find({ relations: ['user', 'game'] });
    }

    findById(id: number): Promise<ReadCommentDto> {
        return this.commentRepository.findOneOrFail({ where: { id }, relations: ['user', 'game'] });
    }

    async create(createCommentDto: CreateCommentDto): Promise<ReadCommentDto> {
        const user = await this.userRepository.findOneBy({ id: createCommentDto.userId });
        const game = await this.gameRepository.findOneBy({ id: createCommentDto.gameId });
        if (!user || !game) {
            throw new Error('User or Game not found');
        }
        const newComment = this.commentRepository.create({
            ...createCommentDto,
            user,
            game,
        });
        return this.commentRepository.save(newComment);
    }

    async update(id: number, updateCommentDto: UpdateCommentDto): Promise<ReadCommentDto> {
        const comment = await this.findById(id);
        if (updateCommentDto.userId) {
            const user = await this.userRepository.findOneBy({ id: updateCommentDto.userId });
            if (!user) throw new Error('User not found');
            comment.user = user;
        }
        if (updateCommentDto.gameId) {
            const game = await this.gameRepository.findOneBy({ id: updateCommentDto.gameId });
            if (!game) throw new Error('Game not found');
            comment.game = game;
        }
        Object.assign(comment, updateCommentDto);
        return this.commentRepository.save(comment);
    }

    async remove(id: number): Promise<DeleteCommentDto> {
        await this.commentRepository.delete(id);
        return { id };
    }
}
