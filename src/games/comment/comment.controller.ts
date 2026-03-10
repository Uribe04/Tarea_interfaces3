import { Controller, Get, Param } from '@nestjs/common';

import { CommentService } from './comment.service';
import { CreateCommentDto } from './dto/create-comment-dto';
import { UpdateCommentDto } from './dto/update-comment-dto';
import { Comment } from '../entities/comment.entity';

@Controller('comments')
export class CommentController {
    constructor(private readonly commentService: CommentService) {}

    @Get()
    findAll(): Promise<Comment[]> {
        return this.commentService.findAll();
    }

    @Get(':id')
    findById(@Param('id') id: string): Promise<Comment> {
        return this.commentService.findById(+id);
    }
}
