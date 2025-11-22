import dotenv from 'dotenv';
import { localConfig } from './local';
import { devConfig } from './dev';
import { prodConfig } from './prod';

// Load environment-specific .env file
const envFile = `.env.${process.env.NODE_ENV || 'local'}`;
dotenv.config({ path: envFile });

type Config = {
  NODE_ENV: string;
  PORT: number;
  HOST: string;
  DATABASE_URL: string;
  MONGODB_URL: string;
  JWT_SECRET: string;
  JWT_REFRESH_SECRET: string;
  JWT_EXPIRES_IN: string;
  JWT_REFRESH_EXPIRES_IN: string;
  GOOGLE_CLIENT_ID: string;
  GOOGLE_CLIENT_SECRET: string;
  GOOGLE_CALLBACK_URL: string;
  GITHUB_CLIENT_ID: string;
  GITHUB_CLIENT_SECRET: string;
  GITHUB_CALLBACK_URL: string;
  REDIS_HOST: string;
  REDIS_PORT: number;
  REDIS_PASSWORD: string;
  EMAIL_HOST: string;
  EMAIL_PORT: number;
  EMAIL_USER: string;
  EMAIL_PASSWORD: string;
  EMAIL_FROM: string;
  AWS_REGION: string;
  AWS_ACCESS_KEY_ID: string;
  AWS_SECRET_ACCESS_KEY: string;
  AWS_S3_BUCKET: string;
  RATE_LIMIT_WINDOW_MS: number;
  RATE_LIMIT_MAX_REQUESTS: number;
  CORS_ORIGIN: string | string[];
  LOG_LEVEL: string;
  ENABLE_RESPONSE_TIME: boolean;
};

const configs: Record<string, Config> = {
  local: localConfig as Config,
  development: devConfig as Config,
  production: prodConfig as Config,
};

const env = process.env.NODE_ENV || 'local';

export const config: Config = configs[env] || localConfig;

export default config;

