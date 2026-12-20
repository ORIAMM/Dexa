import {
    Injectable,
    BadRequestException,
    ConflictException,
    NotFoundException
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository, QueryFailedError } from 'typeorm';
import { hash } from 'argon2';

import { User } from './user.entity';
import { RegisterEmployeeDto } from './dto/register-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly users: Repository<User>
    ) {}
    private calculateWorkDuration(start: string, end: string) {
        const [startHour, startMinute] = start.split(':').map(Number);
        const [endHour, endMinute] = end.split(':').map(Number);

        const startMinutes = startHour * 60 + startMinute;
        const endMinutes = endHour * 60 + endMinute;

        const durationMinutes =
            (endMinutes - startMinutes + 1440) % 1440;

        if (durationMinutes === 0) {
            throw new BadRequestException('Invalid work hours');
        }

        return durationMinutes * 60 * 1000;
    }

    async registerEmployee(dto: RegisterEmployeeDto) {
        const email = dto.email.trim().toLowerCase();
        const existingUser = await this.users.findOneBy({ email });

        if (existingUser) throw new ConflictException('Email already registered');
        
        const workDurationMs = this.calculateWorkDuration(
            dto.workStart,
            dto.workEnd
        );
        const employee = this.users.create({
            name: dto.name.trim(),
            email,
            passwordHash: await hash(dto.password),
            birthDate: dto.birthDate,
            division: dto.division.trim(),
            position: dto.position.trim(),
            workStart: dto.workStart,
            workEnd: dto.workEnd,
            workDurationMs,
            role: 'employee'
        });

        try {
            const savedEmployee = await this.users.save(employee);

            return this.toEmployee(savedEmployee);
        } catch (error) {
            if (
                error instanceof QueryFailedError &&
                'code' in error.driverError &&
                error.driverError.code === 'ER_DUP_ENTRY'
            ) {
                throw new ConflictException('Email already registered');
            }

            throw error;
        }    
    }
    private toEmployee(user: User) {
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            birthDate: user.birthDate,
            division: user.division,
            position: user.position,
            workStart: user.workStart?.slice(0, 5) ?? null,
            workEnd: user.workEnd?.slice(0, 5) ?? null,
            workDurationMs: user.workDurationMs
        };
    }

    async getEmployees(){
        const employees = await this.users.find({
            where: { role: 'employee' },
            order: { id: 'ASC' }
        });

        return employees.map(employee => this.toEmployee(employee));
    }

    async updateEmployee(id: number, dto: UpdateEmployeeDto) {
        try {
            return await this.users.manager.transaction(async (manager) => {
                const employee = await manager.findOne(User, {
                    where: { id, role: 'employee' },
                    lock: { mode: 'pessimistic_write' }
                });

                if (!employee) throw new NotFoundException('Employee not found');

                employee.name = dto.name?.trim() ?? employee.name;
                employee.email = dto.email?.trim().toLowerCase() ?? employee.email;
                employee.birthDate = dto.birthDate ?? employee.birthDate;
                employee.division = dto.division?.trim() ?? employee.division;
                employee.position = dto.position?.trim() ?? employee.position;

                if (dto.workStart !== undefined || dto.workEnd !== undefined) {
                    const workStart = dto.workStart ?? employee.workStart?.slice(0, 5);
                    const workEnd = dto.workEnd ?? employee.workEnd?.slice(0, 5);

                    if (!workStart || !workEnd) {
                        throw new BadRequestException('Both work start and work end are required');
                    }

                    employee.workStart = workStart;
                    employee.workEnd = workEnd;
                    employee.workDurationMs = this.calculateWorkDuration(workStart, workEnd);
                }

                if (dto.password !== undefined) {
                    employee.passwordHash = await hash(dto.password);
                }

                const savedEmployee = await manager.save(employee);
                return this.toEmployee(savedEmployee);
            });
        } catch (error) {
            if (
                error instanceof QueryFailedError &&
                'code' in error.driverError &&
                error.driverError.code === 'ER_DUP_ENTRY'
            ) {
                throw new ConflictException('Email already registered');
            }

            throw error;
        }
    }
}
