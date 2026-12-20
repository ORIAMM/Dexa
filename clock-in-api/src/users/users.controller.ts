import {
    Controller,
    Get,
    Post,
    Patch,
    Body,
    Req,
    Param,
    ParseIntPipe,
    Header,
    UseGuards,
    UsePipes,
    ValidationPipe,
    ForbiddenException,
    BadRequestException
} from '@nestjs/common';

import { UsersService } from './users.service';
import { RegisterEmployeeDto } from './dto/register-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

import {
    SessionGuard,
    type AuthenticatedRequest
} from '../auth/session.guard';

@Controller('users')
@UseGuards(SessionGuard)
export class UsersController {

    constructor(private readonly usersService: UsersService) {}

    @Get('employees')
    @Header('Cache-Control', 'no-store')
    getEmployees(@Req() req: AuthenticatedRequest) {

        if (req.currentUser.role !== 'supervisor') {
            throw new ForbiddenException('Access denied');
        }

        return this.usersService.getEmployees();
    }

    @Post('employees')
    @UsePipes(new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true
    }))
    registerEmployee(
        @Body() dto: RegisterEmployeeDto,
        @Req() req: AuthenticatedRequest
    ) {
        if (req.currentUser.role !== 'supervisor') {
            throw new ForbiddenException('Access denied');
        }

        return this.usersService.registerEmployee(dto);
    }

    @Patch('employees/:id')
    @UsePipes(new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true
    }))
    updateEmployee(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateEmployeeDto,
        @Req() req: AuthenticatedRequest
    ) {
        if (req.currentUser.role !== 'supervisor') {
            throw new ForbiddenException('Access denied');
        }

        if (!Number.isSafeInteger(id) || id < 1) {
            throw new BadRequestException('Invalid employee ID');
        }

        return this.usersService.updateEmployee(id, dto);
    }
}
