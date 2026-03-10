import { Controller, Get, Param } from '@nestjs/common';

import { GameService } from './game.service';
import { CreateGameDto } from './dto/create-game-dto';
import { UpdateGameDto } from './dto/update-game-dto';
import { Game } from '../entities/game.entity';

@Controller('games')
export class GameController {
    constructor(private readonly gameService: GameService) {}

    @Get()
    findAll(): Promise<Game[]> {
        return this.gameService.findAll();
    }

    @Get(':id')
    findById(@Param('id') id: string): Promise<Game> {
        return this.gameService.findById(+id);
    }
}
