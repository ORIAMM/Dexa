import {
    Body, Controller, Get, Header, HttpCode, HttpStatus, Post, Req, Res, UsePipes, ValidationPipe, UseGuards
} from '@nestjs/common';
import { IsEmail, IsString, Length, MaxLength } from 'class-validator';
import { AuthService } from './auth.service';
import type { Request, Response } from 'express';
import { SessionGuard, type AuthenticatedRequest } from './session.guard';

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

    @Get('me')
    @Header('Cache-Control', 'no-store')
    @UseGuards(SessionGuard)
    async me(@Req() req: AuthenticatedRequest) {
        return req.currentUser;
    }

    @Post('logout')
    @HttpCode(HttpStatus.NO_CONTENT)
    @Header('Cache-Control', 'no-store')
    async logout(
        @Req() req: Request,
        @Res({ passthrough: true }) res: Response
    ): Promise<void> {
        await new Promise<void>((resolve, reject) => {
            req.session.destroy((error) => error ? reject(error) : resolve());
        });

        res.clearCookie('connect.sid', { path: '/', httpOnly: true, sameSite: 'lax' });
    }
}
