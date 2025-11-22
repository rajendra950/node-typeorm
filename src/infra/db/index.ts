import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { MongoClient } from 'mongodb';
import config from '../../environment';
import { logConsole } from '../../utils/logger';
import { UserEntity } from '../../application/user/entities/user.entity';

// PostgreSQL DataSource
export const PostgresDataSource = new DataSource({
  type: 'postgres',
  url: config.DATABASE_URL,
  synchronize: config.NODE_ENV === 'local',
  logging: config.NODE_ENV === 'local' || config.NODE_ENV === 'development',
  entities: [UserEntity],
  migrations: [__dirname + '/migrations/*.{ts,js}'],
  subscribers: [],
  ssl: config.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

// MongoDB Client
let mongoClient: MongoClient | null = null;

export const connectPostgres = async () => {
  try {
    if (!PostgresDataSource.isInitialized) {
      await PostgresDataSource.initialize();
      logConsole.info('PostgreSQL database connected successfully');
    }
  } catch (error) {
    logConsole.error('Error connecting to PostgreSQL database', error);
    throw error;
  }
};

export const connectMongoDB = async () => {
  try {
    if (!mongoClient) {
      mongoClient = new MongoClient(config.MONGODB_URL);
      await mongoClient.connect();
      logConsole.info('MongoDB connected successfully');
    }
    return mongoClient;
  } catch (error) {
    logConsole.error('Error connecting to MongoDB', error);
    throw error;
  }
};

export const getMongoDatabase = (dbName: string = 'datastore') => {
  if (!mongoClient) {
    throw new Error('MongoDB client not initialized. Call connectMongoDB first.');
  }
  return mongoClient.db(dbName);
};

export const disconnectDatabases = async () => {
  try {
    if (PostgresDataSource.isInitialized) {
      await PostgresDataSource.destroy();
      logConsole.info('PostgreSQL disconnected');
    }

    if (mongoClient) {
      await mongoClient.close();
      mongoClient = null;
      logConsole.info('MongoDB disconnected');
    }
  } catch (error) {
    logConsole.error('Error disconnecting databases', error);
  }
};

export default PostgresDataSource;

