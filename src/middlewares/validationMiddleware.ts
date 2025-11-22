import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';
import ResponseHandler from '../utils/responseHandler';

/**
 * Middleware to validate request body, query, or params using Zod
 */
export const validateSchema = (schema: ZodSchema, property: 'body' | 'query' | 'params' = 'body') => {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      schema.parse(req[property]);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const formattedErrors = error.errors.map((err) => ({
          field: err.path.join('.'),
          message: err.message,
        }));
        ResponseHandler.validationError(res, formattedErrors);
      } else {
        ResponseHandler.validationError(res, error);
      }
    }
  };
};

/**
 * Middleware to validate request body
 */
export const validateBody = (schema: ZodSchema) => {
  return validateSchema(schema, 'body');
};

/**
 * Middleware to validate query parameters
 */
export const validateQuery = (schema: ZodSchema) => {
  return validateSchema(schema, 'query');
};

/**
 * Middleware to validate route parameters
 */
export const validateParams = (schema: ZodSchema) => {
  return validateSchema(schema, 'params');
};

export default validateSchema;

