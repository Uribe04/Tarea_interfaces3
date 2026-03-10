import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';

import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user-dto';
import { UpdateUserDto } from './dto/update-user-dto';
import { ReadUserDto } from './dto/read-user-dto';
import { DeleteUserDto } from './dto/delete-user-dto';

@Controller('users')
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Get()
    findAll(): Promise<ReadUserDto[]> {
        return this.userService.findAll();
    }

    @Get(':id')
    findById(@Param('id') id: string): Promise<ReadUserDto> {
        return this.userService.findById(+id);
    }

    @Post()
    create(@Body() createUserDto: CreateUserDto): Promise<ReadUserDto> {
        return this.userService.create(createUserDto);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto): Promise<ReadUserDto> {
        return this.userService.update(+id, updateUserDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string): Promise<DeleteUserDto> {
        return this.userService.remove(+id);
    }
}
