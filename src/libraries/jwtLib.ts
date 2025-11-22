import jwt, { SignOptions, VerifyOptions } from 'jsonwebtoken';
import config from '../environment';
import { logConsole } from '../utils/logger';

export interface TokenPayload {
  userId: string;
  email: string;
  [key: string]: any;
}

export class JwtService {
  /**
   * Generate access token
   */
  generateAccessToken(payload: TokenPayload): string {
    try {
      const options = {
        expiresIn: config.JWT_EXPIRES_IN
      };
      return jwt.sign(payload, config.JWT_SECRET, options as any);
    } catch (error) {
      logConsole.error('Error generating access token', error);
      throw new Error('Failed to generate access token');
    }
  }

  /**
   * Generate refresh token
   */
  generateRefreshToken(payload: TokenPayload): string {
    try {
      const options = {
        expiresIn: config.JWT_REFRESH_EXPIRES_IN
      };
      return jwt.sign(payload, config.JWT_REFRESH_SECRET, options as any);
    } catch (error) {
      logConsole.error('Error generating refresh token', error);
      throw new Error('Failed to generate refresh token');
    }
  }

  /**
   * Generate both access and refresh tokens
   */
  generateTokens(payload: TokenPayload): { accessToken: string; refreshToken: string } {
    return {
      accessToken: this.generateAccessToken(payload),
      refreshToken: this.generateRefreshToken(payload),
    };
  }

  /**
   * Verify access token
   */
  verifyAccessToken(token: string): TokenPayload {
    try {
      const options: VerifyOptions = {
        algorithms: ['HS256'],
      };

      return jwt.verify(token, config.JWT_SECRET, options) as TokenPayload;
    } catch (error) {
      if (error instanceof jwt.TokenExpiredError) {
        throw new Error('Access token has expired');
      } else if (error instanceof jwt.JsonWebTokenError) {
        throw new Error('Invalid access token');
      }
      logConsole.error('Error verifying access token', error);
      throw new Error('Failed to verify access token');
    }
  }

  /**
   * Verify refresh token
   */
  verifyRefreshToken(token: string): TokenPayload {
    try {
      const options: VerifyOptions = {
        algorithms: ['HS256'],
      };

      return jwt.verify(token, config.JWT_REFRESH_SECRET, options) as TokenPayload;
    } catch (error) {
      if (error instanceof jwt.TokenExpiredError) {
        throw new Error('Refresh token has expired');
      } else if (error instanceof jwt.JsonWebTokenError) {
        throw new Error('Invalid refresh token');
      }
      logConsole.error('Error verifying refresh token', error);
      throw new Error('Failed to verify refresh token');
    }
  }

  /**
   * Decode token without verification
   */
  decodeToken(token: string): any {
    try {
      return jwt.decode(token);
    } catch (error) {
      logConsole.error('Error decoding token', error);
      return null;
    }
  }

  /**
   * Get token expiry time
   */
  getTokenExpiry(token: string): Date | null {
    try {
      const decoded: any = this.decodeToken(token);
      if (decoded && decoded.exp) {
        return new Date(decoded.exp * 1000);
      }
      return null;
    } catch (error) {
      logConsole.error('Error getting token expiry', error);
      return null;
    }
  }

  /**
   * Check if token is expired
   */
  isTokenExpired(token: string): boolean {
    try {
      const expiry = this.getTokenExpiry(token);
      if (!expiry) return true;
      return expiry < new Date();
    } catch (error) {
      return true;
    }
  }

  /**
   * Generate custom token
   */
  generateCustomToken(
    payload: any,
    secret: string,
    expiresIn: string | number
  ): string {
    try {
      const options = {
        expiresIn: expiresIn
      };
      return jwt.sign(payload, secret, options as any);
    } catch (error) {
      logConsole.error('Error generating custom token', error);
      throw new Error('Failed to generate custom token');
    }
  }

  /**
   * Verify custom token
   */
  verifyCustomToken(token: string, secret: string): any {
    try {
      const options: VerifyOptions = {
        algorithms: ['HS256'],
      };

      return jwt.verify(token, secret, options);
    } catch (error) {
      logConsole.error('Error verifying custom token', error);
      throw new Error('Failed to verify custom token');
    }
  }
}

export default new JwtService();

