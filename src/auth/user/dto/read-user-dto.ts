export class ReadUserDto {
    id: number;
    username: string;
    email: string;
    passwordHash: string;
    bio: string;
    createdAt: Date;
    role: any; // or import Role
}
