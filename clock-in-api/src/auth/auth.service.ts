import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { verify } from 'argon2';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';

export type SessionUser = Pick<User, 'id' | 'email' | 'role'>;

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly users: Repository<User>,
  ) {}

  async verifyCredentials(email: string, password: string) {
    const user = await this.users
      .createQueryBuilder('user')
      .addSelect('user.passwordHash')
      .where('user.email = :email', { email: email.trim().toLowerCase() })
      .getOne();

    if (!user || !(await verify(user.passwordHash, password))) {
      throw new UnauthorizedException('Email atau password salah.');
    }

    return { id: user.id, email: user.email, role: user.role };
  }

    async getSessionUser(userId?: number): Promise<SessionUser> {
    if(!userId) throw new UnauthorizedException('User tidak ditemukan. Silahkan login kembali.');

    const user = await this.users.findOneBy({ id: userId });
    if(!user) throw new UnauthorizedException('Session tidak valid. Silahkan login kembali.');
    
    return { id: user.id, email: user.email, role: user.role };
    }
}