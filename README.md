# Node.js TypeScript Enterprise Application

A production-ready enterprise Node.js application built with TypeScript, Express, TypeORM, and a clean layered architecture.

## 🚀 Features

- **Layered Architecture**: Clean separation between Application and Domain layers
- **TypeScript**: Full type safety and modern JavaScript features
- **Express.js**: Fast, unopinionated web framework
- **TypeORM**: Multi-database support (PostgreSQL, MongoDB)
- **Authentication**: JWT + Refresh tokens with OAuth2 skeleton (Google, GitHub)
- **Validation**: Input validation using Zod
- **Security**: Rate limiting, CORS, Helmet security headers
- **File Upload**: S3-compatible abstraction for file handling
- **Logging**: Structured logging with Winston
- **Testing**: Jest testing framework setup
- **API Documentation**: Swagger/OpenAPI documentation
- **Docker**: Full Docker and docker-compose support
- **Environment Management**: Separate configs for local, dev, and prod

## 📁 Project Structure

```
src/
├── app.ts                      # Express app configuration
├── server.ts                   # Server entry point
│
├── environment/                # Environment-specific configurations
│   ├── local.ts
│   ├── dev.ts
│   ├── prod.ts
│   └── index.ts
│
├── utils/                      # Shared utilities
│   ├── logger.ts              # Winston logger
│   ├── responseHandler.ts     # API response formatter
│   ├── helpers.ts             # Helper functions
│   └── common/                # Constants
│
├── libraries/                  # External service libraries
│   ├── email.ts               # Email service
│   ├── redis.lib.ts           # Redis client
│   └── jwtLib.ts              # JWT utilities
│
├── middlewares/               # Express middlewares
│   ├── authMiddleware.ts      # JWT authentication
│   ├── rateLimiter.ts         # Rate limiting
│   ├── validationMiddleware.ts # Request validation
│   ├── responseTimeMiddleware.ts # Response time tracking
│   └── errorHandler.ts        # Global error handling
│
├── application/               # Business modules
│   ├── auth/
│   │   ├── auth.module.ts
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── dto/
│   │   └── strategies/        # OAuth strategies
│   │
│   └── user/
│       ├── user.module.ts
│       ├── user.controller.ts
│       ├── user.service.ts
│       ├── dto/
│       └── entities/
│
├── infra/                     # Infrastructure
│   ├── db/
│   │   ├── index.ts
│   │   ├── migrations/
│   │   └── seeders/
│   └── fileUpload/
│       ├── s3Client.ts
│       └── multerConfig.ts
│
└── tests/                     # Test files
    ├── user.test.ts
    └── helpers.test.ts
```

## 🛠️ Installation

### Prerequisites

- Node.js 20+ and npm
- PostgreSQL 16+
- MongoDB 7+ (optional)
- Redis 7+ (optional but recommended)
- Docker & Docker Compose (for containerized deployment)

### Local Setup

1. **Clone the repository**

```bash
git clone <repository-url>
cd node-typeorm
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

Create `.env.local` file in the root directory (see ENV_SETUP.md for template):

```bash
cp ENV_SETUP.md .env.local
# Edit .env.local with your configuration
```

4. **Set up the database**

Make sure PostgreSQL is running, then run migrations:

```bash
npm run migration:run
```

5. **Seed the database**

```bash
npm run seed
```

This will create 10 dummy user records in the `user_master` table.

6. **Start the development server**

```bash
npm run dev:local
```

The server will start at `http://localhost:8000`

## 🐳 Docker Deployment

### Local Environment

```bash
# Create .env.local file first
cp ENV_SETUP.md .env.local

# Build and run
npm run docker:build:local
npm run docker:up:local
```

### Development Environment

```bash
# Create .env.dev file first
cp ENV_SETUP.md .env.dev

# Build and run
npm run docker:build:dev
npm run docker:up:dev
```

### Production Environment

```bash
# Create .env.prod file first
cp ENV_SETUP.md .env.prod

# Build and run
npm run docker:build:prod
npm run docker:up:prod
```

### Stop Docker Services

```bash
npm run docker:down
```

## 📚 API Documentation

Once the server is running, access the Swagger documentation at:

```
http://localhost:8000/api-docs
```

## 🔐 Authentication

### Headers Required

All protected routes require the following headers:

```
x-access-token: <JWT_ACCESS_TOKEN>
x-refresh-token: <JWT_REFRESH_TOKEN>  # Optional, only for refresh endpoint
```

### Authentication Flow

1. **Register**: `POST /api/auth/register`
2. **Login**: `POST /api/auth/login` - Returns access & refresh tokens
3. **Access Protected Routes**: Include `x-access-token` in headers
4. **Refresh Token**: `POST /api/auth/refresh` - Get new access token
5. **Logout**: `POST /api/auth/logout`

## 📋 Available API Endpoints

### Auth Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/profile` - Get user profile
- `GET /api/auth/google` - Google OAuth (skeleton)
- `GET /api/auth/github` - GitHub OAuth (skeleton)

### User Endpoints

- `GET /api/users` - Get all users (paginated)
- `GET /api/users/:userId` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:userId` - Update user
- `DELETE /api/users/:userId` - Delete user (soft delete)
- `GET /api/users/stats` - Get user statistics

### Health Check

- `GET /health` - API health check
- `GET /` - API information

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 🗃️ Database

### Migrations

```bash
# Create a new migration
npm run migration:create -- src/infra/db/migrations/MigrationName

# Generate migration from entities
npm run migration:generate -- src/infra/db/migrations/MigrationName

# Run migrations
npm run migration:run

# Revert last migration
npm run migration:revert
```

### Seeders

```bash
# Run all seeders
npm run seed
```

## 📊 User Master Table

The `user_master` table includes:

- `user_id` (UUID, Primary Key)
- `first_name` (VARCHAR)
- `last_name` (VARCHAR)
- `password` (VARCHAR, hashed)
- `mobile_no` (VARCHAR, indexed)
- `email_id` (VARCHAR, unique, indexed)
- `creation_date` (TIMESTAMP)
- `modification_date` (TIMESTAMP)
- `is_active` (BOOLEAN)
- `is_email_verified` (BOOLEAN)
- `last_login` (TIMESTAMP, nullable)

## 🔧 Environment Variables

Key environment variables (see ENV_SETUP.md for full list):

- `NODE_ENV` - Environment (local, development, production)
- `PORT` - Server port
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - JWT signing secret
- `JWT_REFRESH_SECRET` - Refresh token secret
- `REDIS_HOST` - Redis host
- `EMAIL_HOST` - SMTP host for emails
- `AWS_S3_BUCKET` - S3 bucket for file uploads

## 📝 Scripts

- `npm run dev` - Start development server (development mode)
- `npm run dev:local` - Start development server (local mode)
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run lint` - Lint code
- `npm run lint:fix` - Fix linting issues

## 🚦 Response Time Tracking

Response time middleware is enabled for **local** and **development** environments only. It adds an `X-Response-Time` header to all responses and logs the response time.

In **production**, this feature is disabled for performance optimization.

## 🔒 Security Features

- Helmet for security headers
- CORS with configurable origins
- Rate limiting on all API endpoints
- Strict rate limiting on authentication endpoints
- Input validation using Zod schemas
- JWT token-based authentication
- Password hashing with bcrypt
- SQL injection prevention via TypeORM

## 📧 Email Notifications

Email service is configured and ready to use:

- Welcome emails on registration
- Password reset emails
- Email verification
- Custom notification emails

## 📦 File Uploads

S3-compatible file upload abstraction is ready:

- Upload to AWS S3 or compatible services
- File validation and filtering
- Signed URL generation
- File management operations

## 🐛 Logging

Structured logging with Winston:

- Console logging for all environments
- File logging (daily rotate) for dev/prod
- Different log levels by environment
- Request/response logging
- Error tracking

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

ISC

## 👥 Support

For support, email support@example.com or create an issue in the repository.

---

Built with ❤️ using Node.js, TypeScript, and Express

