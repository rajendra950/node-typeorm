import { Request, Response, NextFunction } from 'express';
import { logConsole } from '../utils/logger';
import ResponseHandler from '../utils/responseHandler';

/**
 * Global error handling middleware
 */
export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  logConsole.error('Unhandled error', {
    error: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
  });

  // Handle specific error types
  if (err.name === 'ValidationError') {
    ResponseHandler.validationError(res, err.errors);
    return;
  }

  if (err.name === 'UnauthorizedError') {
    ResponseHandler.unauthorized(res, err.message);
    return;
  }

  if (err.name === 'NotFoundError') {
    ResponseHandler.notFound(res, err.message);
    return;
  }

  // Default error response
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';

  ResponseHandler.error(res, message, statusCode, err);
};

/**
 * 404 handler - must be placed after all routes
 */
export const notFoundHandler = (req: Request, res: Response): void => {
  ResponseHandler.notFound(res, `Route ${req.method} ${req.path} not found`);
};

export default errorHandler;

