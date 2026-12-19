import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('attendances')
export class Attendance {
    @PrimaryGeneratedColumn({ unsigned: true })
    id!: number;

    @Column({ name: 'user_id', unsigned: true })
    userId!: number;

    @Column({ name: 'check_in_at_ms', type: 'bigint', unsigned: true })
    checkInAtMs!: string;

    @Column({
        name: 'check_out_at_ms',
        type: 'bigint',
        unsigned: true,
        nullable: true
    })
    checkOutAtMs!: string | null;

    @Column({ name: 'work_duration_ms', type: 'int', unsigned: true })
    workDurationMs!: number;
}