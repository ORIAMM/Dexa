import {
    Controller,
    Get,
    Post,
    Header,
    Req,
    Param,
    ParseIntPipe,
    UseGuards,
    UploadedFile,
    UseInterceptors,
    ParseFilePipe,
    FileTypeValidator,
    StreamableFile,
    ForbiddenException
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';

import { AttendanceService, type AttendancePhotoUpload } from './attendance.service';

import {
    SessionGuard,
    type AuthenticatedRequest
} from '../auth/session.guard';

@Controller('attendance')
@UseGuards(SessionGuard)
export class AttendanceController {
    constructor(private readonly attendanceService: AttendanceService) {}

    @Post('check-in')
    @UseInterceptors(FileInterceptor('photo', {
        limits: { fileSize: 5 * 1024 * 1024, files: 1, fields: 0 }
    }))
    checkIn(
        @Req() req: AuthenticatedRequest,
        @UploadedFile(new ParseFilePipe({
            validators: [new FileTypeValidator({
                fileType: /^image\/(jpeg|png|webp)$/,
                overrideMimeType: true,
                errorMessage: 'Please upload a JPEG, PNG, or WebP photo.'
            })]
        })) photo: AttendancePhotoUpload
    ) {
        return this.attendanceService.checkIn(req.currentUser.id, photo);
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

    @Get(':attendanceId/photo')
    @Header('Cache-Control', 'private, no-store')
    @Header('X-Content-Type-Options', 'nosniff')
    async getPhoto(
        @Param('attendanceId', ParseIntPipe) attendanceId: number,
        @Req() req: AuthenticatedRequest
    ) {
        const user = req.currentUser;
        const photo = await this.attendanceService.getPhoto(attendanceId, user.id, user.role);

        return new StreamableFile(photo.buffer, {
            type: photo.mimeType,
            disposition: 'inline'
        });
    }

}

