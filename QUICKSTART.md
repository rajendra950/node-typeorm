# Quick Start Guide

Get the application up and running in minutes!

## 🚀 Quick Start (Docker - Recommended)

The fastest way to get started is using Docker:

### Step 1: Create Environment File

Create a `.env.local` file in the root directory:

```env
NODE_ENV=local
PORT=8000
HOST=0.0.0.0
DATABASE_URL=postgresql://postgres:root@postgres:5432/datastore?schema=public
MONGODB_URL=mongodb://admin:admin123@mongodb:27017/datastore
JWT_SECRET=your-super-secret-jwt-key-change-this
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this
REDIS_HOST=redis
REDIS_PORT=6379
REDIS_PASSWORD=
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=noreply@example.com
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-aws-key
AWS_SECRET_ACCESS_KEY=your-aws-secret
AWS_S3_BUCKET=your-bucket
CORS_ORIGIN=*
POSTGRES_USER=postgres
POSTGRES_PASSWORD=root
POSTGRES_DB=datastore
MONGO_USER=admin
MONGO_PASSWORD=admin123
```

### Step 2: Run with Docker Compose

```bash
docker-compose --env-file .env.local up -d
```

That's it! The application will start with all dependencies (PostgreSQL, MongoDB, Redis).

### Step 3: Run Migrations and Seed Data

```bash
# Access the app container
docker exec -it datastore-app-local sh

# Run migrations
npm run migration:run

# Seed 10 dummy users
npm run seed

# Exit container
exit
```

### Step 4: Test the API

```bash
# Health check
curl http://localhost:8000/health

# Register a user
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "Test@123",
    "mobileNo": "+1234567890"
  }'

# Login
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@example.com",
    "password": "Password123!"
  }'
```

### Step 5: Access Swagger Documentation

Open your browser and go to:
```
http://localhost:8000/api-docs
```

## 💻 Quick Start (Local Development)

### Prerequisites

- Node.js 20+
- PostgreSQL 16+
- Redis 7+ (optional)
- MongoDB 7+ (optional)

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Set Up Environment

Create `.env.local` file:

```env
NODE_ENV=local
PORT=8000
HOST=0.0.0.0
DATABASE_URL=postgresql://postgres:root@localhost:5432/datastore?schema=public
MONGODB_URL=mongodb://localhost:27017/datastore
JWT_SECRET=your-super-secret-jwt-key-change-this
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this
REDIS_HOST=localhost
REDIS_PORT=6379
CORS_ORIGIN=*
```

### Step 3: Set Up Database

```bash
# Create database in PostgreSQL
psql -U postgres -c "CREATE DATABASE datastore;"

# Run migrations
npm run migration:run

# Seed data (10 dummy users)
npm run seed
```

### Step 4: Start Development Server

```bash
npm run dev:local
```

## 🎯 Testing the API

### 1. Register a New User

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

### 2. Login

```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@example.com",
    "password": "Password123!"
  }'
```

**Note**: The seeder creates 10 users with email pattern: `firstname.lastname@example.com` and password: `Password123!`

### 3. Get User List (Protected)

```bash
curl http://localhost:8000/api/users \
  -H "x-access-token: YOUR_ACCESS_TOKEN"
```

### 4. Get User Profile

```bash
curl http://localhost:8000/api/auth/profile \
  -H "x-access-token: YOUR_ACCESS_TOKEN"
```

## 📊 Default Users (After Seeding)

The seeder creates 10 users:

1. john.doe@example.com
2. jane.smith@example.com
3. michael.johnson@example.com
4. emily.williams@example.com
5. david.brown@example.com
6. sarah.davis@example.com
7. robert.miller@example.com
8. lisa.wilson@example.com
9. james.moore@example.com
10. amanda.taylor@example.com

**Password for all users**: `Password123!`

## 🔍 Accessing Services

- **API**: http://localhost:8000
- **Swagger Docs**: http://localhost:8000/api-docs
- **Health Check**: http://localhost:8000/health
- **PgAdmin** (if using Docker with tools profile): http://localhost:5050

## 🛠️ Useful Commands

```bash
# Build the project
npm run build

# Run tests
npm test

# Lint code
npm run lint

# Stop Docker services
npm run docker:down

# View logs
docker-compose logs -f app

# Access database (Docker)
docker exec -it datastore-postgres-local psql -U postgres -d datastore
```

## ⚡ Environment-Specific Deployment

### Local
```bash
npm run docker:up:local
```

### Development
```bash
npm run docker:up:dev
```

### Production
```bash
npm run docker:up:prod
```

## 🎨 Response Time Tracking

For local and development environments, the API includes response time tracking:
- Check the `X-Response-Time` header in responses
- View response times in logs

This is **disabled in production** for performance.

## 🔐 Authentication Headers

All protected endpoints require:

```
x-access-token: <YOUR_JWT_ACCESS_TOKEN>
```

For token refresh:
```
x-refresh-token: <YOUR_JWT_REFRESH_TOKEN>
```

## 🎉 You're Ready!

Your enterprise Node.js application is now running with:

✅ User authentication (JWT + Refresh tokens)  
✅ User management API  
✅ Database with 10 seeded users  
✅ Rate limiting & security  
✅ Swagger documentation  
✅ Structured logging  
✅ Docker support  
✅ Multi-database support  

Check the [README.md](README.md) for detailed documentation and advanced features!

