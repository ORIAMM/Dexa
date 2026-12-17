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
}