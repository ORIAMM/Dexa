import {
    Injectable,
    BadRequestException,
    NotFoundException,
    ConflictException,
} from '@nestjs/common';

import { DataSource, IsNull } from 'typeorm'; //isNull buat cari Data absensi yang belum memiliki waktu Check Out
import { Attendance } from './attendance.entity';
import { User } from '../users/user.entity';

@Injectable()
export class AttendanceService {
    constructor(private readonly dataSource: DataSource) {}

    async checkIn(userId: number){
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
            }); 

            return manager.save(attendance);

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

            return manager.save(activeAttendace);

        });
    }
    
    async getHistoryAttendance(userId: number){
        return this.dataSource.getRepository(Attendance).find({
            where: { userId },
            order: { checkInAtMs: 'DESC' },
        });
    }

    async getAllHistoryAttendance(){
        return this.dataSource.getRepository(Attendance).find({
            order: { checkInAtMs: 'DESC' },
        });
    }

}
