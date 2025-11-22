# Environment Configuration Setup

This project requires environment-specific configuration files. Create the following files in the root directory:

## .env.local

```env
NODE_ENV=local
PORT=8000
HOST=0.0.0.0

DATABASE_URL=postgresql://postgres:root@localhost:5432/datastore?schema=public
MONGODB_URL=mongodb://localhost:27017/datastore

JWT_SECRET=local-jwt-secret-key-change-in-production
JWT_REFRESH_SECRET=local-refresh-secret-key-change-in-production

GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:8000/api/auth/google/callback

GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
GITHUB_CALLBACK_URL=http://localhost:8000/api/auth/github/callback

REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=noreply@example.com

AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-aws-access-key-id
AWS_SECRET_ACCESS_KEY=your-aws-secret-access-key
AWS_S3_BUCKET=your-bucket-name

CORS_ORIGIN=*
```

## .env.dev

```env
NODE_ENV=development
PORT=8000
HOST=0.0.0.0

DATABASE_URL=postgresql://postgres:root@postgres-dev:5432/datastore_dev?schema=public
MONGODB_URL=mongodb://mongodb-dev:27017/datastore_dev

JWT_SECRET=dev-jwt-secret-key-change-in-production
JWT_REFRESH_SECRET=dev-refresh-secret-key-change-in-production
datastore
REDIS_HOST=redis-dev
REDIS_PORT=6379
REDIS_PASSWORD=

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=dev@example.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=dev@example.com

AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-aws-access-key-id-dev
AWS_SECRET_ACCESS_KEY=your-aws-secret-access-key-dev
AWS_S3_BUCKET=your-bucket-name-dev

CORS_ORIGIN=https://dev.example.com,http://localhost:8000
```

## .env.prod

```env
NODE_ENV=production
PORT=8000
HOST=0.0.0.0

DATABASE_URL=postgresql://user:password@postgres-prod:5432/datastore_prod?schema=public
MONGODB_URL=mongodb://mongodb-prod:27017/datastore_prod

JWT_SECRET=production-jwt-secret-use-very-strong-random-secret
JWT_REFRESH_SECRET=production-refresh-secret-use-very-strong-random-secret

REDIS_HOST=redis-prod
REDIS_PORT=6379
REDIS_PASSWORD=your-redis-password

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=noreply@example.com
EMAIL_PASSWORD=your-production-app-password
EMAIL_FROM=noreply@example.com

AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-aws-access-key-id-prod
AWS_SECRET_ACCESS_KEY=your-aws-secret-access-key-prod
AWS_S3_BUCKET=your-production-bucket

CORS_ORIGIN=https://example.com,https://www.example.com
```

## Quick Setup Script

Copy and paste these files or use:

```bash
# For local development
cp ENV_SETUP.md .env.local
# Edit .env.local with your values
```

