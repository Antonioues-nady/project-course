import { Module } from "@nestjs/common";
import { UsersController } from "./user.controller";
import { UserService } from "./user.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "./entites/user.untity";

const schema = [User];

@Module({
    imports: [TypeOrmModule.forFeature(schema)],
    controllers: [UsersController],
    providers: [UserService],
})

export class UserModule { }