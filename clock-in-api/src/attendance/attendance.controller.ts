import {
    Controller,
    Get,
    Post,
    Req,
    Param,
    ParseIntPipe,
    UseGuards,
    ForbiddenException
} from '@nestjs/common';

import { AttendanceService } from './attendance.service';

import {
    SessionGuard,
    type AuthenticatedRequest
} from '../auth/session.guard';

@Controller('attendance')
@UseGuards(SessionGuard)
export class AttendanceController {
    constructor(private readonly attendanceService: AttendanceService) {}

    @Post('check-in')
    checkIn(@Req() req: AuthenticatedRequest) {
        return this.attendanceService.checkIn(req.currentUser.id);
    }

    @Post('check-out')
    checkOut(@Req() req: AuthenticatedRequest) {
        return this.attendanceService.checkOut(
        req.currentUser.id
    );
    }

    @Get('history')
    getAllHistory(@Req() req: AuthenticatedRequest) {
    if (req.currentUser.role !== 'supervisor') {
        throw new ForbiddenException('Access denied');
    }
    return this.attendanceService.getAllHistoryAttendance();
    }

    @Get('history/:userId')
    getHistory(
        @Param('userId', ParseIntPipe) userId: number,
        @Req() req: AuthenticatedRequest
        ) {
        const user = req.currentUser;

        if (user.role !== 'supervisor' && user.id !== userId) throw new ForbiddenException('Access denied');
    
        return this.attendanceService.getHistoryAttendance(userId);
    }

}

