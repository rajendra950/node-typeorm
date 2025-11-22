import { Response } from 'express';
import { AuthRequest } from '../../middlewares/authMiddleware';
import authService from './auth.service';
import ResponseHandler from '../../utils/responseHandler';
import { AUTH_MESSAGES } from '../../utils/common';
import { logConsole } from '../../utils/logger';

export class AuthController {
  /**
   * Login endpoint
   */
  async login(req: AuthRequest, res: Response): Promise<void> {
    try {
      const result = await authService.login(req.body);
      ResponseHandler.success(res, result, AUTH_MESSAGES.LOGIN_SUCCESS);
    } catch (error: any) {
      logConsole.error('Login error', error);
      ResponseHandler.error(res, error.message || 'Login failed', 401);
    }
  }

  /**
   * Register endpoint
   */
  async register(req: AuthRequest, res: Response): Promise<void> {
    try {
      const result = await authService.register(req.body);
      ResponseHandler.created(res, result, AUTH_MESSAGES.REGISTER_SUCCESS);
    } catch (error: any) {
      logConsole.error('Registration error', error);
      ResponseHandler.error(res, error.message || 'Registration failed', 400);
    }
  }

  /**
   * Refresh token endpoint
   */
  async refreshToken(req: AuthRequest, res: Response): Promise<void> {
    try {
      const reqHeaders = req.headers as any;
      const refreshToken = reqHeaders['x-refresh-token'] as string;

      if (!refreshToken) {
        ResponseHandler.error(res, AUTH_MESSAGES.REFRESH_TOKEN_MISSING, 400);
        return;
      }

      const result = await authService.refreshToken(refreshToken);
      ResponseHandler.success(res, result, AUTH_MESSAGES.REFRESH_SUCCESS);
    } catch (error: any) {
      logConsole.error('Token refresh error', error);
      ResponseHandler.error(res, error.message || 'Token refresh failed', 401);
    }
  }

  /**
   * Logout endpoint
   */
  async logout(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.user?.userId;
      if (!userId) {
        ResponseHandler.unauthorized(res, AUTH_MESSAGES.UNAUTHORIZED);
        return;
      }

      const result = await authService.logout(userId);
      ResponseHandler.success(res, result, AUTH_MESSAGES.LOGOUT_SUCCESS);
    } catch (error: any) {
      logConsole.error('Logout error', error);
      ResponseHandler.error(res, error.message || 'Logout failed', 500);
    }
  }

  /**
   * Get profile endpoint
   */
  async getProfile(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.user?.userId;
      if (!userId) {
        ResponseHandler.unauthorized(res, AUTH_MESSAGES.UNAUTHORIZED);
        return;
      }

      const user = await authService.getProfile(userId);
      ResponseHandler.success(res, user, 'Profile fetched successfully');
    } catch (error: any) {
      logConsole.error('Get profile error', error);
      ResponseHandler.error(res, error.message || 'Failed to fetch profile', 500);
    }
  }

  /**
   * OAuth2 Google callback (skeleton)
   */
  async googleCallback(req: AuthRequest, res: Response): Promise<void> {
    try {
      // This is a skeleton - actual implementation would use passport-google-oauth20
      ResponseHandler.success(res, { message: 'Google OAuth not fully implemented' });
    } catch (error: any) {
      logConsole.error('Google OAuth error', error);
      ResponseHandler.error(res, error.message || 'Google OAuth failed', 500);
    }
  }

  /**
   * OAuth2 GitHub callback (skeleton)
   */
  async githubCallback(req: AuthRequest, res: Response): Promise<void> {
    try {
      // This is a skeleton - actual implementation would use passport-github2
      ResponseHandler.success(res, { message: 'GitHub OAuth not fully implemented' });
    } catch (error: any) {
      logConsole.error('GitHub OAuth error', error);
      ResponseHandler.error(res, error.message || 'GitHub OAuth failed', 500);
    }
  }
}

export default new AuthController();

