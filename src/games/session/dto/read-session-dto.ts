import { SessionStatus } from '../../entities/session.entity';

export class ReadSessionDto {
    id: number;
    dateSession: Date;
    status: SessionStatus;
    notes: string;
    game: any;
    host: any;
}