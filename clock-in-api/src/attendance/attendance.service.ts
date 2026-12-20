import {
    Injectable,
    BadRequestException,
    NotFoundException,
    ConflictException,
} from '@nestjs/common';

import { DataSource, IsNull } from 'typeorm'; //isNull buat cari Data absensi yang belum memiliki waktu Check Out
import { Attendance } from './attendance.entity';
import { User, type UserRole } from '../users/user.entity';

export type AttendancePhotoUpload = {
    buffer: Buffer;
    mimetype: string;
};

@Injectable()
export class AttendanceService {
    constructor(private readonly dataSource: DataSource) {}

    private toAttendanceRecord(attendance: Attendance) {
        return {
            id: attendance.id,
            userId: attendance.userId,
            checkInAtMs: attendance.checkInAtMs,
            checkOutAtMs: attendance.checkOutAtMs,
            workDurationMs: attendance.workDurationMs,
            hasPhoto: Boolean(attendance.photoMimeType)
        };
    }

    async checkIn(userId: number, photo: AttendancePhotoUpload){
        return this.dataSource.transaction(async (manager) => {
            const user = await manager.findOne(User, {
                where: { id: userId },
                lock: { mode: 'pessimistic_write' },
            });
            
            if (!user) throw new NotFoundException('User not found');
            
            const activeAttendace = await manager.findOne(Attendance, {
                where: {
                    userId: user.id,
                    checkOutAtMs: IsNull(),
                }
            });

            if (activeAttendace) throw new ConflictException('Already checked in');

            const attendance = manager.create(Attendance, {
                userId: user.id,
                checkInAtMs: String(Date.now()),
                checkOutAtMs: null,
                workDurationMs: user.workDurationMs,
                photoData: photo.buffer,
                photoMimeType: photo.mimetype,
            }); 

            return this.toAttendanceRecord(await manager.save(attendance));

        });
    }
    
    async checkOut(userId: number){
        return this.dataSource.transaction(async (manager) => {

            const user = await manager.findOne(User, {
                where: { id: userId },
                lock: { mode: 'pessimistic_write' },
            });

            if (!user) throw new NotFoundException('User not found');

            const activeAttendace = await manager.findOne(Attendance, {
                where: {
                    userId: user.id,
                    checkOutAtMs: IsNull(),
                }
            });

            if (!activeAttendace) throw new BadRequestException('Not checked in');

            const now = Date.now();
            const elpasedMs = now - Number(activeAttendace.checkInAtMs);

            if (elpasedMs < activeAttendace.workDurationMs) throw new BadRequestException('Cannot check out before work duration');

            activeAttendace.checkOutAtMs = String(now);

            return this.toAttendanceRecord(await manager.save(activeAttendace));

        });
    }
    
    async getHistoryAttendance(userId: number){
        const records = await this.dataSource.getRepository(Attendance).find({
            where: { userId },
            order: { checkInAtMs: 'DESC' },
        });
        return records.map(record => this.toAttendanceRecord(record));
    }

    async getAllHistoryAttendance(){
        const records = await this.dataSource.getRepository(Attendance).find({
            order: { checkInAtMs: 'DESC' },
        });
        return records.map(record => this.toAttendanceRecord(record));
    }

    async getPhoto(attendanceId: number, userId: number, role: UserRole) {
        const query = this.dataSource.getRepository(Attendance)
            .createQueryBuilder('attendance')
            .addSelect('attendance.photoData')
            .where('attendance.id = :attendanceId', { attendanceId });

        if (role !== 'supervisor') {
            query.andWhere('attendance.userId = :userId', { userId });
        }

        const attendance = await query.getOne();
        if (!attendance?.photoData || !attendance.photoMimeType) {
            throw new NotFoundException('Attendance photo not found');
        }

        return { buffer: attendance.photoData, mimeType: attendance.photoMimeType };
    }
}
