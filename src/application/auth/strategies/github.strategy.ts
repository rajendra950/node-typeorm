/**
 * GitHub OAuth2 Strategy Skeleton
 * 
 * To fully implement:
 * 1. Install passport and passport-github2
 * 2. Configure GitHub OAuth credentials in environment
 * 3. Implement user creation/lookup logic
 * 
 * Example implementation:
 * 
 * import passport from 'passport';
 * import { Strategy as GitHubStrategy } from 'passport-github2';
 * import config from '../../../environment';
 * 
 * passport.use(new GitHubStrategy({
 *   clientID: config.GITHUB_CLIENT_ID,
 *   clientSecret: config.GITHUB_CLIENT_SECRET,
 *   callbackURL: config.GITHUB_CALLBACK_URL,
 * }, async (accessToken, refreshToken, profile, done) => {
 *   try {
 *     // Find or create user based on GitHub profile
 *     // Return user to done callback
 *   } catch (error) {
 *     done(error);
 *   }
 * }));
 */

export const githubStrategyConfig = {
  name: 'github',
  scope: ['user:email'],
};

export default githubStrategyConfig;

