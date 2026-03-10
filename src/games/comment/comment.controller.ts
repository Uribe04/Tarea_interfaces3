import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';

import { CommentService } from './comment.service';
import { CreateCommentDto } from './dto/create-comment-dto';
import { UpdateCommentDto } from './dto/update-comment-dto';
import { ReadCommentDto } from './dto/read-comment-dto';
import { DeleteCommentDto } from './dto/delete-comment-dto';

@Controller('comments')
export class CommentController {
    constructor(private readonly commentService: CommentService) {}

    @Get()
    findAll(): Promise<ReadCommentDto[]> {
        return this.commentService.findAll();
    }

    @Get(':id')
    findById(@Param('id') id: string): Promise<ReadCommentDto> {
        return this.commentService.findById(+id);
    }

    @Post()
    create(@Body() createCommentDto: CreateCommentDto): Promise<ReadCommentDto> {
        return this.commentService.create(createCommentDto);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() updateCommentDto: UpdateCommentDto): Promise<ReadCommentDto> {
        return this.commentService.update(+id, updateCommentDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string): Promise<DeleteCommentDto> {
        return this.commentService.remove(+id);
    }
}