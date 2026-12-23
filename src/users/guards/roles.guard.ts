

import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Roles } from './roles.decorator';
import { log } from 'console';


@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private reflector: Reflector) { }

    canActivate(context: ExecutionContext): boolean {
        const roles = this.reflector.get(Roles, context.getHandler());
        // log('rolles==>', roles);
        // if (!Roles) {
        //     console.log('ok null');

        //     return true;
        // }
        if (!roles.includes('Admin')) {
            return false;
        }
        return true;
    }
} 
