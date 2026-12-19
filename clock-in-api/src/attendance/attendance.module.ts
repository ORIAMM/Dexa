import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Attendance } from './attendance.entity';
import { User } from '../users/user.entity';
import { AuthModule } from '../auth/auth.module';
import { AttendanceService } from './attendance.service';
import { AttendanceController } from './attendance.controller';

@Module({
    imports: [
        TypeOrmModule.forFeature([Attendance, User]),
        AuthModule,
        
    ],
    providers: [AttendanceService],
    controllers: [AttendanceController],
})
export class AttendanceModule {}