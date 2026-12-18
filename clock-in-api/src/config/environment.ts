export interface Environment {
  API_PORT: number;
  CORS_ORIGINS: string[];
  MYSQL_HOST: string;
  MYSQL_PORT: number;
  MYSQL_DATABASE: string;
  MYSQL_USER: string;
  MYSQL_PASSWORD: string;
  SESSION_SECRET: string;
}

function requiredString(env: Record<string, unknown>, key: string): string {
  const value = env[key];

  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`Isi ${key} di file .env.`);
  }

  return value;
}

function readPort(env: Record<string, unknown>, key: string, fallback: number): number {
  const port = Number(env[key] ?? fallback);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`${key} harus berupa nomor port antara 1 dan 65535.`);
  }

  return port;
}

export function validateEnvironment(env: Record<string, unknown>): Environment {
  return {
    API_PORT: readPort(env, 'API_PORT', 3000),
    CORS_ORIGINS: String(env.CORS_ORIGINS ?? 'http://localhost:5173,http://127.0.0.1:5173')
      .split(',')
      .map((origin) => origin.trim())
      .filter(Boolean),
    MYSQL_HOST: String(env.MYSQL_HOST ?? '127.0.0.1'),
    MYSQL_PORT: readPort(env, 'MYSQL_PORT', 3307),
    MYSQL_DATABASE: requiredString(env, 'MYSQL_DATABASE'),
    MYSQL_USER: requiredString(env, 'MYSQL_USER'),
    MYSQL_PASSWORD: requiredString(env, 'MYSQL_PASSWORD'),
    SESSION_SECRET: requiredString(env, 'SESSION_SECRET'),
  };
}
