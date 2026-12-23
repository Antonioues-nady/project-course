
import { HttpException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entites/user.untity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/Update-User.Dto';


@Injectable()
export class UserService {
    constructor(@InjectRepository(User) private readonly user: Repository<User>,
    ) { }
    async findAll() {
        const users = await this.user.find();
        return {
            data: users,
            count: users.length,
        }



    }
    async create(createUserDto: CreateUserDto): Promise<any> {
        const user = await this.user.create(createUserDto);
        return this.user.save(user);
    }

    async findOne(id) {
        const user = await this.user.findOne({ where: { id: id } });
        if (!user) {
            throw new HttpException('User not found', 404);
        }
        return user;
    }
    async update(id: string, updateUserDto: UpdateUserDto) {
        const user = await this.user.findOne({ where: { id } });
        if (!user) {
            throw new HttpException('User not found', 404);
        }
        Object.assign(user, updateUserDto);
        return this.user.save(user);
    }
    async Delete(id: string) {
        const user = await this.user.findOne({ where: { id: id } });
        if (!user) {
            throw new HttpException('User not found', 404);
        }
        return this.user.delete(id);
    }
}


