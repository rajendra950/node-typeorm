// Auth module constants

export const AUTH_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful',
  LOGOUT_SUCCESS: 'Logout successful',
  REGISTER_SUCCESS: 'Registration successful',
  INVALID_CREDENTIALS: 'Invalid email or password',
  TOKEN_EXPIRED: 'Token has expired',
  TOKEN_INVALID: 'Invalid token',
  TOKEN_MISSING: 'Access token is required',
  REFRESH_TOKEN_MISSING: 'Refresh token is required',
  REFRESH_TOKEN_INVALID: 'Invalid refresh token',
  REFRESH_SUCCESS: 'Token refreshed successfully',
  UNAUTHORIZED: 'Unauthorized access',
  USER_ALREADY_EXISTS: 'User already exists',
  PASSWORD_RESET_SUCCESS: 'Password reset successful',
  EMAIL_VERIFICATION_SENT: 'Verification email sent',
  EMAIL_VERIFIED: 'Email verified successfully',
};

export const TOKEN_TYPES = {
  ACCESS: 'access',
  REFRESH: 'refresh',
  RESET_PASSWORD: 'reset_password',
  VERIFY_EMAIL: 'verify_email',
};

export const AUTH_STRATEGIES = {
  JWT: 'jwt',
  GOOGLE: 'google',
  GITHUB: 'github',
};

export const PASSWORD_REQUIREMENTS = {
  MIN_LENGTH: 8,
  REQUIRE_UPPERCASE: true,
  REQUIRE_LOWERCASE: true,
  REQUIRE_NUMBER: true,
  REQUIRE_SPECIAL: true,
};

