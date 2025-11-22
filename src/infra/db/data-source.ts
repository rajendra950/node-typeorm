import 'reflect-metadata';
import { DataSource } from 'typeorm';
import dotenv from 'dotenv';
import { UserEntity } from '../../application/user/entities/user.entity';

// Load environment file
const envFile = `.env.${process.env.NODE_ENV || 'local'}`;
dotenv.config({ path: envFile });

// PostgreSQL DataSource for migrations
export default new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL || 'postgresql://postgres:root@localhost:5432/nodeai',
  synchronize: false,
  logging: true,
  entities: [UserEntity],
  migrations: [__dirname + '/migrations/*.{ts,js}'],
  subscribers: [],
});

