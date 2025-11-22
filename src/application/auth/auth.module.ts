import { Router } from 'express';
import authController from './auth.controller';
import { authMiddleware } from '../../middlewares/authMiddleware';
import { validateBody } from '../../middlewares/validationMiddleware';
import { authLimiter } from '../../middlewares/rateLimiter';
import { LoginDtoSchema, RegisterDtoSchema } from './dto/auth.dto';

const authRouter = Router();

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user
 * @access  Public
 */
authRouter.post(
  '/register',
  validateBody(RegisterDtoSchema),
  (req, res) => authController.register(req as any, res)
);

/**
 * @route   POST /api/auth/login
 * @desc    Login user
 * @access  Public
 */
authRouter.post(
  '/login',
  authLimiter,
  validateBody(LoginDtoSchema),
  (req, res) => authController.login(req as any, res)
);

/**
 * @route   POST /api/auth/refresh
 * @desc    Refresh access token
 * @access  Public
 */
authRouter.post(
  '/refresh',
  (req, res) => authController.refreshToken(req as any, res)
);

/**
 * @route   POST /api/auth/logout
 * @desc    Logout user
 * @access  Protected
 */
authRouter.post(
  '/logout',
  authMiddleware,
  (req, res) => authController.logout(req as any, res)
);

/**
 * @route   GET /api/auth/profile
 * @desc    Get user profile
 * @access  Protected
 */
authRouter.get(
  '/profile',
  authMiddleware,
  (req, res) => authController.getProfile(req as any, res)
);

/**
 * @route   GET /api/auth/google
 * @desc    Google OAuth login (skeleton)
 * @access  Public
 */
authRouter.get('/google', (req, res) => {
  res.json({ message: 'Google OAuth - Redirect to Google login page here' });
});

/**
 * @route   GET /api/auth/google/callback
 * @desc    Google OAuth callback (skeleton)
 * @access  Public
 */
authRouter.get(
  '/google/callback',
  (req, res) => authController.googleCallback(req as any, res)
);

/**
 * @route   GET /api/auth/github
 * @desc    GitHub OAuth login (skeleton)
 * @access  Public
 */
authRouter.get('/github', (req, res) => {
  res.json({ message: 'GitHub OAuth - Redirect to GitHub login page here' });
});

/**
 * @route   GET /api/auth/github/callback
 * @desc    GitHub OAuth callback (skeleton)
 * @access  Public
 */
authRouter.get(
  '/github/callback',
  (req, res) => authController.githubCallback(req as any, res)
);

export default authRouter;

