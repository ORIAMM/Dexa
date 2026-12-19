import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export type UserRole = 'employee' | 'supervisor';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn({ unsigned: true })
  id!: number;

  @Column({ type: 'varchar', length: 254, unique: true })
  email!: string;

  @Column({ name: 'password_hash', type: 'varchar', length: 255, select: false })
  passwordHash!: string;

  @Column({ type: 'enum', enum: ['employee', 'supervisor'], default: 'employee' })
  role!: UserRole;

  @Column({name: 'work_duration_ms', type: 'int', unsigned: true, default: 28800000})
  workDurationMs!: number;

  @Column({ type: 'varchar', length: 120, nullable: true })
  name!: string | null;

  @Column({ name: 'birth_date', type: 'date', nullable: true })
  birthDate!: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  division!: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  position!: string | null;

  @Column({ name: 'work_start', type: 'time', nullable: true })
  workStart!: string | null;

  @Column({ name: 'work_end', type: 'time', nullable: true })
  workEnd!: string | null;
}