import responseTime from 'response-time';
import { Request, Response } from 'express';
import config from '../environment';
import { logConsole } from '../utils/logger';

/**
 * Middleware to track API response time
 * Only enabled for local and development environments
 */
export const responseTimeMiddleware = responseTime((req: Request, res: Response, time: number) => {
  if (config.ENABLE_RESPONSE_TIME) {
    const responseTimeMs = time.toFixed(2);
    
    // Log response time
    logConsole.http(`${req.method} ${req.url} - ${res.statusCode} - ${responseTimeMs}ms`);
    
    // Add response time header
    res.setHeader('X-Response-Time', `${responseTimeMs}ms`);
  }
});

export default responseTimeMiddleware;

