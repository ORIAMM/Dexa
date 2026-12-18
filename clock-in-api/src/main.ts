import 'reflect-metadata';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import type { Environment } from './config/environment';
import session from 'express-session';
import createMySQLStore from 'express-mysql-session';


async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  const config = app.get<ConfigService<Environment, true>>(ConfigService);
  const MySQLStore = createMySQLStore(session);
  
  const store = new MySQLStore({
    host: config.get('MYSQL_HOST', { infer: true }),
    port: config.get('MYSQL_PORT', { infer: true }),
    user: config.get('MYSQL_USER', { infer: true }),
    password: config.get('MYSQL_PASSWORD', { infer: true }),
    database: config.get('MYSQL_DATABASE', { infer: true }),
  });
  
  app.enableCors({ origin: config.get('CORS_ORIGINS', { infer: true }) });
  app.enableShutdownHooks();

  app.use(
    session({
      secret: config.get('SESSION_SECRET', { infer: true }), store,
      resave: false,
      saveUninitialized: false,
      cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: false, //HTTP lokal
        maxAge: 1000 * 60 * 60 * 24 * 7,
        },
    }));
        // 7 hari
  await app.listen(config.get('API_PORT', { infer: true }), '127.0.0.1');
}

void bootstrap();
