import { PostgresDataSource } from '../../infra/db';
import { UserEntity } from '../user/entities/user.entity';
import { LoginDto, RegisterDto } from './dto/auth.dto';
import { hashPassword, comparePassword, sanitizeUser } from '../../utils/helpers';
import jwtLib, { TokenPayload } from '../../libraries/jwtLib';
import redisLib from '../../libraries/redis.lib';
import emailService from '../../libraries/email';
import { AUTH_MESSAGES } from '../../utils/common';
import { logConsole } from '../../utils/logger';

export class AuthService {
  private userRepository = PostgresDataSource.getRepository(UserEntity);

  /**
   * User login
   */
  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    // Find user
    const user = await this.userRepository.findOne({
      where: { emailId: email },
    });

    if (!user) {
      throw new Error(AUTH_MESSAGES.INVALID_CREDENTIALS);
    }

    // Check if user is active
    if (!user.isActive) {
      throw new Error('Account is inactive. Please contact support.');
    }

    // Verify password
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      throw new Error(AUTH_MESSAGES.INVALID_CREDENTIALS);
    }

    // Generate tokens
    const payload: TokenPayload = {
      userId: user.userId,
      email: user.emailId,
    };

    const { accessToken, refreshToken } = jwtLib.generateTokens(payload);

    // Store refresh token in Redis
    await redisLib.set(
      `refresh_token:${user.userId}`,
      refreshToken,
      7 * 24 * 60 * 60 // 7 days
    );

    // Update last login
    user.lastLogin = new Date();
    await this.userRepository.save(user);

    logConsole.info('User logged in successfully', { userId: user.userId, email: user.emailId });

    return {
      user: sanitizeUser(user),
      accessToken,
      refreshToken,
    };
  }

  /**
   * User registration
   */
  async register(registerDto: RegisterDto) {
    const { email, password, firstName, lastName, mobileNo } = registerDto;

    // Check if user exists
    const existingUser = await this.userRepository.findOne({
      where: { emailId: email },
    });

    if (existingUser) {
      throw new Error(AUTH_MESSAGES.USER_ALREADY_EXISTS);
    }

    // Check if mobile exists
    const existingMobile = await this.userRepository.findOne({
      where: { mobileNo },
    });

    if (existingMobile) {
      throw new Error('Mobile number already exists');
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user
    const newUser = this.userRepository.create({
      firstName,
      lastName,
      emailId: email,
      password: hashedPassword,
      mobileNo,
      isActive: true,
      isEmailVerified: false,
    });

    await this.userRepository.save(newUser);

    // Send welcome email
    await emailService.sendWelcomeEmail(email, firstName);

    logConsole.info('User registered successfully', { userId: newUser.userId, email });

    return {
      user: sanitizeUser(newUser),
      message: AUTH_MESSAGES.REGISTER_SUCCESS,
    };
  }

  /**
   * Refresh access token
   */
  async refreshToken(refreshToken: string) {
    try {
      // Verify refresh token
      const decoded = jwtLib.verifyRefreshToken(refreshToken);

      // Check if refresh token exists in Redis
      const storedToken = await redisLib.get(`refresh_token:${decoded.userId}`);
      if (!storedToken || storedToken !== refreshToken) {
        throw new Error(AUTH_MESSAGES.REFRESH_TOKEN_INVALID);
      }

      // Find user
      const user = await this.userRepository.findOne({
        where: { userId: decoded.userId },
      });

      if (!user || !user.isActive) {
        throw new Error(AUTH_MESSAGES.UNAUTHORIZED);
      }

      // Generate new access token
      const payload: TokenPayload = {
        userId: user.userId,
        email: user.emailId,
      };

      const newAccessToken = jwtLib.generateAccessToken(payload);

      logConsole.info('Token refreshed successfully', { userId: user.userId });

      return {
        accessToken: newAccessToken,
        refreshToken,
      };
    } catch (error: any) {
      logConsole.error('Token refresh failed', error);
      throw new Error(AUTH_MESSAGES.REFRESH_TOKEN_INVALID);
    }
  }

  /**
   * Logout user
   */
  async logout(userId: string) {
    // Remove refresh token from Redis
    await redisLib.delete(`refresh_token:${userId}`);
    
    logConsole.info('User logged out successfully', { userId });

    return {
      message: AUTH_MESSAGES.LOGOUT_SUCCESS,
    };
  }

  /**
   * Get current user profile
   */
  async getProfile(userId: string) {
    const user = await this.userRepository.findOne({
      where: { userId },
    });

    if (!user) {
      throw new Error('User not found');
    }

    return sanitizeUser(user);
  }
}

export default new AuthService();

