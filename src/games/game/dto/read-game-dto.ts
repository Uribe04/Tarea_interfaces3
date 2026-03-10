import { GameCategory } from '../../entities/game.entity';

export class ReadGameDto {
    id: number;
    name: string;
    description: string;
    minPlayers: number;
    maxPlayers: number;
    category: GameCategory;
    createdBy: any;
}