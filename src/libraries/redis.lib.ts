import { createClient, RedisClientType } from 'redis';
import config from '../environment';
import { logConsole } from '../utils/logger';

export class RedisService {
  private client: RedisClientType | null = null;
  private isConnected: boolean = false;

  /**
   * Connect to Redis
   */
  async connect(): Promise<void> {
    if (this.isConnected) {
      return;
    }

    try {
      const redisUrl = config.REDIS_PASSWORD
        ? `redis://:${config.REDIS_PASSWORD}@${config.REDIS_HOST}:${config.REDIS_PORT}`
        : `redis://${config.REDIS_HOST}:${config.REDIS_PORT}`;

      this.client = createClient({
        url: redisUrl,
      });

      this.client.on('error', (err) => {
        logConsole.error('Redis Client Error', err);
        this.isConnected = false;
      });

      this.client.on('connect', () => {
        logConsole.info('Redis client connected');
        this.isConnected = true;
      });

      this.client.on('disconnect', () => {
        logConsole.warn('Redis client disconnected');
        this.isConnected = false;
      });

      await this.client.connect();
    } catch (error) {
      logConsole.error('Failed to connect to Redis', error);
      this.isConnected = false;
    }
  }

  /**
   * Disconnect from Redis
   */
  async disconnect(): Promise<void> {
    if (this.client) {
      await this.client.quit();
      this.isConnected = false;
      logConsole.info('Redis client disconnected');
    }
  }

  /**
   * Set a key-value pair
   */
  async set(key: string, value: string, expiryInSeconds?: number): Promise<boolean> {
    try {
      if (!this.client || !this.isConnected) {
        logConsole.warn('Redis client not connected, skipping set operation');
        return false;
      }

      if (expiryInSeconds) {
        await this.client.setEx(key, expiryInSeconds, value);
      } else {
        await this.client.set(key, value);
      }
      return true;
    } catch (error) {
      logConsole.error('Redis set error', { error, key });
      return false;
    }
  }

  /**
   * Get a value by key
   */
  async get(key: string): Promise<string | null> {
    try {
      if (!this.client || !this.isConnected) {
        logConsole.warn('Redis client not connected, skipping get operation');
        return null;
      }

      return await this.client.get(key);
    } catch (error) {
      logConsole.error('Redis get error', { error, key });
      return null;
    }
  }

  /**
   * Delete a key
   */
  async delete(key: string): Promise<boolean> {
    try {
      if (!this.client || !this.isConnected) {
        logConsole.warn('Redis client not connected, skipping delete operation');
        return false;
      }

      await this.client.del(key);
      return true;
    } catch (error) {
      logConsole.error('Redis delete error', { error, key });
      return false;
    }
  }

  /**
   * Check if a key exists
   */
  async exists(key: string): Promise<boolean> {
    try {
      if (!this.client || !this.isConnected) {
        return false;
      }

      const result = await this.client.exists(key);
      return result === 1;
    } catch (error) {
      logConsole.error('Redis exists error', { error, key });
      return false;
    }
  }

  /**
   * Set expiry on a key
   */
  async expire(key: string, seconds: number): Promise<boolean> {
    try {
      if (!this.client || !this.isConnected) {
        return false;
      }

      await this.client.expire(key, seconds);
      return true;
    } catch (error) {
      logConsole.error('Redis expire error', { error, key });
      return false;
    }
  }

  /**
   * Get multiple keys
   */
  async mGet(keys: string[]): Promise<(string | null)[]> {
    try {
      if (!this.client || !this.isConnected) {
        return [];
      }

      return await this.client.mGet(keys);
    } catch (error) {
      logConsole.error('Redis mGet error', { error, keys });
      return [];
    }
  }

  /**
   * Store object as JSON
   */
  async setObject(key: string, value: any, expiryInSeconds?: number): Promise<boolean> {
    try {
      const jsonString = JSON.stringify(value);
      return await this.set(key, jsonString, expiryInSeconds);
    } catch (error) {
      logConsole.error('Redis setObject error', { error, key });
      return false;
    }
  }

  /**
   * Get object from JSON
   */
  async getObject<T>(key: string): Promise<T | null> {
    try {
      const jsonString = await this.get(key);
      if (!jsonString) return null;
      return JSON.parse(jsonString) as T;
    } catch (error) {
      logConsole.error('Redis getObject error', { error, key });
      return null;
    }
  }

  /**
   * Increment a counter
   */
  async increment(key: string): Promise<number> {
    try {
      if (!this.client || !this.isConnected) {
        return 0;
      }

      return await this.client.incr(key);
    } catch (error) {
      logConsole.error('Redis increment error', { error, key });
      return 0;
    }
  }
}

export default new RedisService();

