import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Comment } from '../entities/comment.entity';
import { User } from '../../auth/entities/user.entity';
import { Game } from '../entities/game.entity';
import { CommentService } from './comment.service';
import { CommentController } from './comment.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Comment, User, Game])],
    providers: [CommentService],
    controllers: [CommentController],
})
export class CommentModule {}
