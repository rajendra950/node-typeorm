import { Response } from 'express';
import { AuthRequest } from '../../middlewares/authMiddleware';
import userService from './user.service';
import ResponseHandler from '../../utils/responseHandler';
import { USER_MESSAGES } from '../../utils/common';
import { logConsole } from '../../utils/logger';

export class UserController {
  /**
   * Get all users
   */
  async getUsers(req: AuthRequest, res: Response): Promise<void> {
    try {
      const result = await userService.getUsers(req.query);
      ResponseHandler.success(res, result, USER_MESSAGES.USERS_FETCHED);
    } catch (error: any) {
      logConsole.error('Get users error', error);
      ResponseHandler.error(res, error.message || 'Failed to fetch users', 500);
    }
  }

  /**
   * Get user by ID
   */
  async getUserById(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { userId } = req.params;
      const user = await userService.getUserById(userId);
      ResponseHandler.success(res, user, USER_MESSAGES.USER_FETCHED);
    } catch (error: any) {
      logConsole.error('Get user error', error);
      const statusCode = error.message === USER_MESSAGES.USER_NOT_FOUND ? 404 : 500;
      ResponseHandler.error(res, error.message || 'Failed to fetch user', statusCode);
    }
  }

  /**
   * Create user
   */
  async createUser(req: AuthRequest, res: Response): Promise<void> {
    try {
      const user = await userService.createUser(req.body);
      ResponseHandler.created(res, user, USER_MESSAGES.USER_CREATED);
    } catch (error: any) {
      logConsole.error('Create user error', error);
      ResponseHandler.error(res, error.message || 'Failed to create user', 400);
    }
  }

  /**
   * Update user
   */
  async updateUser(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { userId } = req.params;
      const user = await userService.updateUser(userId, req.body);
      ResponseHandler.success(res, user, USER_MESSAGES.USER_UPDATED);
    } catch (error: any) {
      logConsole.error('Update user error', error);
      const statusCode = error.message === USER_MESSAGES.USER_NOT_FOUND ? 404 : 500;
      ResponseHandler.error(res, error.message || 'Failed to update user', statusCode);
    }
  }

  /**
   * Delete user
   */
  async deleteUser(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { userId } = req.params;
      const result = await userService.deleteUser(userId);
      ResponseHandler.success(res, result, USER_MESSAGES.USER_DELETED);
    } catch (error: any) {
      logConsole.error('Delete user error', error);
      const statusCode = error.message === USER_MESSAGES.USER_NOT_FOUND ? 404 : 500;
      ResponseHandler.error(res, error.message || 'Failed to delete user', statusCode);
    }
  }

  /**
   * Get user statistics
   */
  async getUserStats(req: AuthRequest, res: Response): Promise<void> {
    try {
      const stats = await userService.getUserStats();
      ResponseHandler.success(res, stats, 'User statistics fetched successfully');
    } catch (error: any) {
      logConsole.error('Get user stats error', error);
      ResponseHandler.error(res, error.message || 'Failed to fetch user statistics', 500);
    }
  }
}

export default new UserController();

