import { Module, RequestMethod } from '@nestjs/common';
import { LoggerMiddleware } from './users/logger.middleware';
import { MiddlewareConsumer, NestModule } from '@nestjs/common';


// import path from 'path';
// import { APP_GUARD } from '@nestjs/core';
// import { RolesGuard } from './users/guards/roles.guard';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './users/user.module';


@Module({
  imports: [
    UserModule,
    TypeOrmModule.forRoot({
      type: 'mariadb',
      host: '127.0.0.1',
      port: 3306,
      username: 'root',
      password: '',
      database: 'typyeorm', // نفس اسم القاعدة اللي في MySQL بالظبط
      autoLoadEntities: true,
      synchronize: true,
    }),
  ],
})
export class AppModule { }

