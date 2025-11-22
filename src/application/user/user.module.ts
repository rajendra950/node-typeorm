import { Router } from 'express';
import userController from './user.controller';
import { authMiddleware } from '../../middlewares/authMiddleware';
import { validateBody, validateParams, validateQuery } from '../../middlewares/validationMiddleware';
import {
  CreateUserDtoSchema,
  UpdateUserDtoSchema,
  GetUsersQueryDtoSchema,
  UserIdParamDtoSchema,
} from './dto/user.dto';

const userRouter = Router();

/**
 * @route   GET /api/users
 * @desc    Get all users with pagination and filters
 * @access  Protected
 */
userRouter.get(
  '/',
  authMiddleware,
  validateQuery(GetUsersQueryDtoSchema),
  (req, res) => userController.getUsers(req as any, res)
);

/**
 * @route   GET /api/users/stats
 * @desc    Get user statistics
 * @access  Protected
 */
userRouter.get(
  '/stats',
  authMiddleware,
  (req, res) => userController.getUserStats(req as any, res)
);

/**
 * @route   GET /api/users/:userId
 * @desc    Get user by ID
 * @access  Protected
 */
userRouter.get(
  '/:userId',
  authMiddleware,
  validateParams(UserIdParamDtoSchema),
  (req, res) => userController.getUserById(req as any, res)
);

/**
 * @route   POST /api/users
 * @desc    Create a new user
 * @access  Protected (Admin only in production)
 */
userRouter.post(
  '/',
  authMiddleware,
  validateBody(CreateUserDtoSchema),
  (req, res) => userController.createUser(req as any, res)
);

/**
 * @route   PUT /api/users/:userId
 * @desc    Update user
 * @access  Protected
 */
userRouter.put(
  '/:userId',
  authMiddleware,
  validateParams(UserIdParamDtoSchema),
  validateBody(UpdateUserDtoSchema),
  (req, res) => userController.updateUser(req as any, res)
);

/**
 * @route   DELETE /api/users/:userId
 * @desc    Delete user (soft delete)
 * @access  Protected (Admin only in production)
 */
userRouter.delete(
  '/:userId',
  authMiddleware,
  validateParams(UserIdParamDtoSchema),
  (req, res) => userController.deleteUser(req as any, res)
);

export default userRouter;

