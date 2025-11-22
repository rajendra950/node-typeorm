import { Request, Response, NextFunction } from 'express';
import jwtLib from '../libraries/jwtLib';
import ResponseHandler from '../utils/responseHandler';
import { AUTH_MESSAGES } from '../utils/common';

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
    [key: string]: any;
  };
}

/**
 * Middleware to verify JWT access token
 */
export const authMiddleware = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const reqHeaders = req.headers as any;
    const accessToken = reqHeaders['x-access-token'] as string;

    if (!accessToken) {
      ResponseHandler.unauthorized(res, AUTH_MESSAGES.TOKEN_MISSING);
      return;
    }

    try {
      const decoded = jwtLib.verifyAccessToken(accessToken);
      req.user = decoded;
      next();
    } catch (error: any) {
      if (error.message.includes('expired')) {
        ResponseHandler.unauthorized(res, AUTH_MESSAGES.TOKEN_EXPIRED);
      } else {
        ResponseHandler.unauthorized(res, AUTH_MESSAGES.TOKEN_INVALID);
      }
    }
  } catch (error) {
    ResponseHandler.error(res, AUTH_MESSAGES.UNAUTHORIZED, 401, error);
  }
};

/**
 * Middleware to verify both access and refresh tokens
 */
export const authWithRefreshMiddleware = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const reqHeaders = req.headers as any;
    const accessToken = reqHeaders['x-access-token'] as string;
    const refreshToken = reqHeaders['x-refresh-token'] as string;

    if (!accessToken || !refreshToken) {
      ResponseHandler.unauthorized(
        res,
        !accessToken ? AUTH_MESSAGES.TOKEN_MISSING : AUTH_MESSAGES.REFRESH_TOKEN_MISSING
      );
      return;
    }

    try {
      const decoded = jwtLib.verifyAccessToken(accessToken);
      req.user = decoded;
      next();
    } catch (error: any) {
      if (error.message.includes('expired')) {
        ResponseHandler.unauthorized(res, AUTH_MESSAGES.TOKEN_EXPIRED);
      } else {
        ResponseHandler.unauthorized(res, AUTH_MESSAGES.TOKEN_INVALID);
      }
    }
  } catch (error) {
    ResponseHandler.error(res, AUTH_MESSAGES.UNAUTHORIZED, 401, error);
  }
};

/**
 * Optional auth middleware - doesn't fail if token is missing
 */
export const optionalAuthMiddleware = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const reqHeaders = req.headers as any;
    const accessToken = reqHeaders['x-access-token'] as string;

    if (accessToken) {
      try {
        const decoded = jwtLib.verifyAccessToken(accessToken);
        req.user = decoded;
      } catch (error) {
        // Silently fail for optional auth
      }
    }

    next();
  } catch (error) {
    next();
  }
};

export default authMiddleware;

