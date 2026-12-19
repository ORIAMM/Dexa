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

    

}