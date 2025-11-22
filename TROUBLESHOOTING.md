# Troubleshooting Guide

Common issues and their solutions.

## 🔴 Installation Issues

### Issue: `npm install` fails

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue: TypeScript compilation errors

**Solution:**
```bash
# Make sure you have TypeScript installed
npm install -g typescript

# Clean build and rebuild
rm -rf dist
npm run build
```

## 🔴 Database Issues

### Issue: Cannot connect to PostgreSQL

**Possible causes and solutions:**

1. **PostgreSQL is not running:**
   ```bash
   # Check if PostgreSQL is running
   # On Linux/Mac:
   pg_isready
   
   # On Docker:
   docker ps | grep postgres
   ```

2. **Wrong connection string:**
   - Check your `DATABASE_URL` in `.env.local`
   - Ensure format: `postgresql://user:password@host:port/database`

3. **Database doesn't exist:**
   ```bash
   # Create database
   psql -U postgres -c "CREATE DATABASE datastore;"
   ```

### Issue: Migration fails

**Solution:**
```bash
# Check if database exists and is accessible
psql -U postgres -l

# Revert last migration if needed
npm run migration:revert

# Try running migrations again
npm run migration:run
```

### Issue: Seeder fails or creates no data

**Solution:**
```bash
# Make sure migrations are run first
npm run migration:run

# Check if users already exist
psql -U postgres -d datastore -c "SELECT COUNT(*) FROM user_master;"

# Run seeder
npm run seed
```

## 🔴 Docker Issues

### Issue: `docker-compose up` fails

**Solution:**
```bash
# Check if .env file exists
ls -la .env.*

# Pull latest images
docker-compose pull

# Rebuild containers
docker-compose build --no-cache

# Start services
docker-compose --env-file .env.local up -d
```

### Issue: Port already in use

**Solution:**
```bash
# Find process using port 8000
# On Linux/Mac:
lsof -i :8000

# On Windows:
netstat -ano | findstr :8000

# Kill the process or change PORT in .env file
```

### Issue: Cannot connect to database in Docker

**Solution:**
```bash
# Make sure all services are running
docker-compose ps

# Check logs
docker-compose logs postgres

# Verify DATABASE_URL uses service name
# Should be: postgresql://postgres:root@postgres:5432/datastore
# NOT: postgresql://postgres:root@localhost:5432/datastore
```

## 🔴 Authentication Issues

### Issue: JWT token invalid or expired

**Solution:**
1. Token might have expired - refresh it:
   ```bash
   curl -X POST http://localhost:8000/api/auth/refresh \
     -H "x-refresh-token: YOUR_REFRESH_TOKEN"
   ```

2. Check JWT secrets in environment file
3. Login again to get new tokens

### Issue: Cannot access protected routes (401 Unauthorized)

**Possible causes:**

1. **Missing token:**
   - Make sure you include `x-access-token` header
   - Format: `x-access-token: YOUR_TOKEN`

2. **Wrong header name:**
   - Use `x-access-token` NOT `Authorization`

3. **Token expired:**
   - Use refresh token to get new access token

## 🔴 Redis Issues

### Issue: Redis connection failed

**Note:** Redis is optional. The application will continue without it.

**Solution if you want to use Redis:**
```bash
# On Linux/Mac:
redis-cli ping
# Should return: PONG

# On Docker:
docker-compose logs redis

# Restart Redis
docker-compose restart redis
```

## 🔴 Email Issues

### Issue: Emails not sending

**Solution:**
1. Check email configuration in `.env.local`
2. For Gmail, you need an "App Password", not your regular password:
   - Go to Google Account Settings
   - Security → 2-Step Verification → App Passwords
   - Generate new app password
   - Use that in `EMAIL_PASSWORD`

3. Test email configuration:
   ```javascript
   // Add this to test email
   import emailService from './libraries/email';
   await emailService.sendEmail('test@example.com', 'Test', '<p>Test email</p>');
   ```

## 🔴 API Response Issues

### Issue: Response time header not showing

**Solution:**
- Response time is only enabled in local/development modes
- Check `ENABLE_RESPONSE_TIME` in environment config
- In production, this is disabled by design

### Issue: CORS errors in browser

**Solution:**
1. Check `CORS_ORIGIN` in `.env.local`
2. For development, set to `*` or your frontend URL
3. For production, set specific origins:
   ```env
   CORS_ORIGIN=https://example.com,https://www.example.com
   ```

## 🔴 File Upload Issues

### Issue: File upload fails

**Solution:**
1. Check AWS credentials in `.env.local`
2. Verify S3 bucket exists and permissions are correct
3. Check file size (max 10MB by default)
4. Verify file type is allowed (see `multerConfig.ts`)

## 🔴 Development Issues

### Issue: Hot reload not working

**Solution:**
```bash
# Make sure you're using the dev script
npm run dev:local

# Try tsx watch directly
npx tsx watch src/server.ts
```

### Issue: TypeScript errors in IDE but builds fine

**Solution:**
```bash
# Restart TypeScript server in VS Code
# Command Palette (Ctrl+Shift+P) → "TypeScript: Restart TS Server"

# Or rebuild
npm run build
```

## 🔴 Test Issues

### Issue: Tests failing

**Solution:**
```bash
# Clear Jest cache
npx jest --clearCache

# Run tests with verbose output
npm test -- --verbose

# Run specific test file
npm test -- src/tests/helpers.test.ts
```

## 🔴 Production Issues

### Issue: Application crashes in production

**Check logs:**
```bash
# Local logs
tail -f logs/combined-*.log
tail -f logs/error-*.log

# Docker logs
docker-compose logs -f app
```

**Common causes:**
1. Missing environment variables
2. Database connection issues
3. Insufficient memory/resources
4. Unhandled promise rejections

### Issue: Performance problems

**Solutions:**
1. Enable Redis for caching
2. Check database indexes
3. Analyze slow queries
4. Enable connection pooling
5. Use PM2 or clustering for Node.js

## 📞 Getting Help

If you're still having issues:

1. Check the logs:
   ```bash
   # Application logs
   tail -f logs/combined-*.log
   
   # Docker logs
   docker-compose logs app
   ```

2. Enable debug logging:
   ```env
   LOG_LEVEL=debug
   ```

3. Create an issue with:
   - Error message
   - Steps to reproduce
   - Environment (OS, Node version, etc.)
   - Relevant logs

## 🔧 Useful Debug Commands

```bash
# Check Node version
node --version

# Check npm version
npm --version

# Check PostgreSQL version
psql --version

# Check Docker version
docker --version

# Check running processes
ps aux | grep node

# Check open ports
netstat -tuln | grep 8000

# Check environment variables
printenv | grep NODE_ENV

# Test database connection
psql -U postgres -d datastore -c "SELECT 1;"

# Test API health
curl http://localhost:8000/health
```

## 📚 Additional Resources

- [Node.js Documentation](https://nodejs.org/docs)
- [TypeORM Documentation](https://typeorm.io)
- [Express Documentation](https://expressjs.com)
- [Docker Documentation](https://docs.docker.com)
- [PostgreSQL Documentation](https://www.postgresql.org/docs)

