import {
    Body, Controller, HttpCode, HttpStatus, Post, Req, UsePipes, ValidationPipe,
} from '@nestjs/common';
import { IsEmail, IsString, Length, MaxLength } from 'class-validator';
import { AuthService } from './auth.service';
import type { Request } from 'express';

class LoginDto {
    @IsEmail()
    @MaxLength(254)
    email!: string;

    @IsString()
    @Length(1, 128)
    password!: string;
}

@Controller('auth')
export class AuthController {
    constructor(private readonly auth: AuthService) {}

    @Post('login')
    @HttpCode(200)
    @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    async login(@Body() body: LoginDto, @Req() req: Request) {
        const user = await this.auth.verifyCredentials(body.email, body.password);

        await new Promise<void>((resolve, reject) => {
            req.session.regenerate((error) => error ? reject(error) : resolve());
        });
        req.session.userId = user.id;
        
        await new Promise<void>((resolve, reject) => {
            req.session.save((error) => error ? reject(error) : resolve());
        });

        return user;
    }
}