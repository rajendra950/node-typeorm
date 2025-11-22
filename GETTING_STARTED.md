# Getting Started Guide

Welcome! This guide will help you get up and running with the Node TypeORM Enterprise Application in just a few minutes.

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Installation Options](#installation-options)
3. [Quick Start with Docker](#quick-start-with-docker)
4. [Quick Start without Docker](#quick-start-without-docker)
5. [First API Calls](#first-api-calls)
6. [What's Next](#whats-next)

---

## Prerequisites

### Required
- **Node.js** 20.x or higher ([Download](https://nodejs.org/))
- **npm** (comes with Node.js)

### For Docker Setup
- **Docker** ([Download](https://www.docker.com/products/docker-desktop))
- **Docker Compose** (included with Docker Desktop)

### For Local Setup
- **PostgreSQL** 16+ ([Download](https://www.postgresql.org/download/))
- **Redis** 7+ (optional but recommended) ([Download](https://redis.io/download))
- **MongoDB** 7+ (optional) ([Download](https://www.mongodb.com/try/download/community))

---

## Installation Options

Choose the setup that works best for you:

| Option | Pros | Cons | Time |
|--------|------|------|------|
| **Docker** | ✅ Everything included<br>✅ No local installs<br>✅ Consistent environment | ❌ Requires Docker<br>❌ Uses more resources | ~5 min |
| **Local** | ✅ Better performance<br>✅ Easier debugging<br>✅ Native tools | ❌ Manual installs<br>❌ OS-specific issues | ~10 min |

---

## Quick Start with Docker

The fastest and easiest way to get started!

### Step 1: Clone and Navigate

```bash
cd node-typeorm
```

### Step 2: Create Environment File

Run the setup script:

```bash
# Linux/Mac
bash scripts/setup-env.sh

# Windows (Git Bash)
bash scripts/setup-env.sh

# Or manually create .env.local
```

**Minimal .env.local for Docker:**

```env
NODE_ENV=local
PORT=8000
HOST=0.0.0.0
DATABASE_URL=postgresql://postgres:root@postgres:5432/storedata?schema=public
MONGODB_URL=mongodb://admin:admin123@mongodb:27017/storedata
JWT_SECRET=my-super-secret-jwt-key-change-in-production
JWT_REFRESH_SECRET=my-super-secret-refresh-key-change-in-production
REDIS_HOST=redis
REDIS_PORT=6379
CORS_ORIGIN=*
POSTGRES_USER=postgres
POSTGRES_PASSWORD=root
POSTGRES_DB=storedata
MONGO_USER=admin
MONGO_PASSWORD=admin123
```

### Step 3: Start Services

```bash
docker-compose --env-file .env.local up -d
```

This will start:
- ✅ Node.js application (port 8000)
- ✅ PostgreSQL (port 5432)
- ✅ MongoDB (port 27017)
- ✅ Redis (port 6379)

### Step 4: Initialize Database

```bash
# Access the container
docker exec -it storedata-app-local sh

# Run migrations
npm run migration:run

# Seed database with 10 users
npm run seed

# Exit
exit
```

### Step 5: Test It!

```bash
# Health check
curl http://localhost:8000/health

# Should return: {"success":true,"message":"API is running",...}
```

### 🎉 Success!

Your API is now running at:
- **API**: http://localhost:8000
- **Swagger Docs**: http://localhost:8000/api-docs
- **Health Check**: http://localhost:8000/health

---

## Quick Start without Docker

For those who prefer local development.

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Set Up PostgreSQL

```bash
# Create database
# Using psql:
psql -U postgres
CREATE DATABASE storedata;
\q

# Or using pgAdmin
```

### Step 3: Create Environment File

Create `.env.local`:

```env
NODE_ENV=local
PORT=8000
HOST=0.0.0.0
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/storedata?schema=public
MONGODB_URL=mongodb://localhost:27017/
JWT_SECRET=my-super-secret-jwt-key-change-in-production
JWT_REFRESH_SECRET=my-super-secret-refresh-key-change-in-production
REDIS_HOST=localhost
REDIS_PORT=6379
CORS_ORIGIN=*
```

**Note**: Replace `YOUR_PASSWORD` with your PostgreSQL password.

### Step 4: Initialize Database

```bash
# Run migrations
npm run migration:run

# Seed database
npm run seed
```

### Step 5: Start Development Server

```bash
npm run dev:local
```

### 🎉 Success!

Your API is now running at http://localhost:8000!

---

## First API Calls

Let's test your API with some real requests.

### 1. Health Check

```bash
curl http://localhost:8000/health
```

**Expected Response:**
```json
{
  "success": true,
  "message": "API is running",
  "environment": "local",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### 2. Login with Seeded User

```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@example.com",
    "password": "Password123!"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "userId": "...",
      "firstName": "John",
      "lastName": "Doe",
      "emailId": "john.doe@example.com"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**Save the `accessToken` for next steps!**

### 3. Get Your Profile

```bash
curl http://localhost:8000/api/auth/profile \
  -H "x-access-token: YOUR_ACCESS_TOKEN_HERE"
```

### 4. Get Users List

```bash
curl http://localhost:8000/api/users?page=1&limit=10 \
  -H "x-access-token: YOUR_ACCESS_TOKEN_HERE"
```

### 5. Register New User

```bash
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "test@example.com",
    "password": "Test@123",
    "mobileNo": "+1234567890"
  }'
```

---

## What's Next?

### 📚 Explore Documentation

1. **[API Reference](API_REFERENCE.md)** - Complete API documentation
2. **[Swagger UI](http://localhost:8000/api-docs)** - Interactive API docs
3. **[README](README.md)** - Full project documentation
4. **[Troubleshooting](TROUBLESHOOTING.md)** - Common issues

### 🎓 Learn the Structure

```
src/
├── application/     # Business logic (auth, user modules)
├── infra/          # Infrastructure (database, file upload)
├── middlewares/    # Express middlewares
├── libraries/      # External services (email, redis, jwt)
├── utils/          # Utilities and helpers
└── environment/    # Environment configs
```

### 🔧 Customize for Your Project

1. **Add New Features**: Create new modules in `application/`
2. **Database Changes**: Create migrations
3. **Add Endpoints**: Follow auth/user module pattern
4. **Configure Services**: Update environment files

### 🧪 Write Tests

```bash
# Run tests
npm test

# Watch mode
npm run test:watch

# With coverage
npm run test:coverage
```

### 🐛 Debugging

```bash
# View logs (Docker)
docker-compose logs -f app

# View local logs
tail -f logs/combined-*.log

# Access PostgreSQL (Docker)
docker exec -it storedata-postgres-local psql -U postgres -d storedata
```

---

## Default Seeded Users

The database comes with 10 users for testing:

| Email | Password | Status |
|-------|----------|--------|
| john.doe@example.com | Password123! | ✅ Active, Verified |
| jane.smith@example.com | Password123! | ✅ Active, Verified |
| michael.johnson@example.com | Password123! | ✅ Active, Not Verified |
| emily.williams@example.com | Password123! | ✅ Active, Verified |
| david.brown@example.com | Password123! | ✅ Active, Verified |
| sarah.davis@example.com | Password123! | ❌ Inactive |
| robert.miller@example.com | Password123! | ✅ Active, Verified |
| lisa.wilson@example.com | Password123! | ✅ Active, Verified |
| james.moore@example.com | Password123! | ✅ Active, Not Verified |
| amanda.taylor@example.com | Password123! | ✅ Active, Verified |

---

## Useful Commands Reference

### Development
```bash
npm run dev:local        # Start local dev server
npm run dev              # Start dev server
npm run build            # Build for production
npm start                # Start production server
npm test                 # Run tests
npm run lint             # Lint code
```

### Database
```bash
npm run migration:run    # Run migrations
npm run migration:revert # Revert last migration
npm run seed             # Seed database
```

### Docker
```bash
docker-compose --env-file .env.local up -d    # Start
docker-compose ps                              # Status
docker-compose logs -f app                     # View logs
docker-compose down                            # Stop
docker-compose down -v                         # Stop & remove volumes
```

---

## Common Issues

### "Cannot connect to database"

**Docker**: Make sure services are running
```bash
docker-compose ps
```

**Local**: Check PostgreSQL is running
```bash
pg_isready
```

### "Port 8000 already in use"

**Find and kill process**:
```bash
# Linux/Mac
lsof -ti:8000 | xargs kill -9

# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

### "Migration failed"

**Check database exists**:
```bash
psql -U postgres -l | grep storedata
```

**Check connection string**:
```bash
echo $DATABASE_URL
```

For more issues, see [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

---

## Need Help?

- 📖 **Documentation**: Check README.md and other guides
- 🐛 **Issues**: See TROUBLESHOOTING.md
- 💡 **Examples**: Check API_REFERENCE.md for examples
- 🌐 **Swagger**: http://localhost:8000/api-docs

---

## Summary

You now have:
- ✅ A running Node.js API
- ✅ PostgreSQL database with migrations
- ✅ 10 seeded users for testing
- ✅ JWT authentication system
- ✅ Complete API documentation
- ✅ Docker setup (optional)

**Start building your application!** 🚀

For detailed information about all features and advanced usage, check the [README.md](README.md) and [PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md).

