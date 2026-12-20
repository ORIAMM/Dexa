import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { type Environment, validateEnvironment } from './config/environment';
import { HealthController } from './health/health.controller';
import { AuthModule } from './auth/auth.module';
import { AttendanceModule } from './attendance/attendance.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, validate: validateEnvironment }),
    AuthModule,
    AttendanceModule,
    UsersModule,
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService<Environment, true>) => ({
        type: 'mysql',
        connectorPackage: 'mysql2',
        host: config.get('MYSQL_HOST', { infer: true }),
        port: config.get('MYSQL_PORT', { infer: true }),
        database: config.get('MYSQL_DATABASE', { infer: true }),
        username: config.get('MYSQL_USER', { infer: true }),
        password: config.get('MYSQL_PASSWORD', { infer: true }),
        autoLoadEntities: true,
        synchronize: false,
        retryAttempts: 3,
        retryDelay: 1000,
      }),
    }),
  ],
  controllers: [HealthController],
})
export class AppModule {}
