import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';

import { GameService } from './game.service';
import { CreateGameDto } from './dto/create-game-dto';
import { UpdateGameDto } from './dto/update-game-dto';
import { ReadGameDto } from './dto/read-game-dto';
import { DeleteGameDto } from './dto/delete-game-dto';

@Controller('games')
export class GameController {
    constructor(private readonly gameService: GameService) {}

    @Get()
    findAll(): Promise<ReadGameDto[]> {
        return this.gameService.findAll();
    }

    @Get(':id')
    findById(@Param('id') id: string): Promise<ReadGameDto> {
        return this.gameService.findById(+id);
    }

    @Post()
    create(@Body() createGameDto: CreateGameDto): Promise<ReadGameDto> {
        return this.gameService.create(createGameDto);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() updateGameDto: UpdateGameDto): Promise<ReadGameDto> {
        return this.gameService.update(+id, updateGameDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string): Promise<DeleteGameDto> {
        return this.gameService.remove(+id);
    }
}