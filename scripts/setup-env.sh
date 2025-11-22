#!/bin/bash

# Environment Setup Script
# This script helps create environment files for different environments

echo "🔧 Node TypeORM Environment Setup"
echo "=================================="
echo ""

# Function to create environment file
create_env_file() {
    local env_name=$1
    local file_name=".env.${env_name}"
    
    if [ -f "$file_name" ]; then
        echo "⚠️  ${file_name} already exists."
        read -p "Do you want to overwrite it? (y/N): " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            echo "Skipping ${file_name}"
            return
        fi
    fi
    
    echo "Creating ${file_name}..."
    
    case $env_name in
        local)
            cat > "$file_name" << 'EOF'
NODE_ENV=local
PORT=3000
HOST=0.0.0.0

# Database
DATABASE_URL=postgresql://postgres:root@localhost:5432/datastore?schema=public
MONGODB_URL=mongodb://localhost:27017/datastore

# JWT
JWT_SECRET=local-jwt-secret-key-change-in-production
JWT_REFRESH_SECRET=local-refresh-secret-key-change-in-production

# OAuth2
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:3000/api/auth/google/callback
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
GITHUB_CALLBACK_URL=http://localhost:3000/api/auth/github/callback

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# Email
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=noreply@example.com

# AWS S3
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-aws-access-key-id
AWS_SECRET_ACCESS_KEY=your-aws-secret-access-key
AWS_S3_BUCKET=your-bucket-name

# CORS
CORS_ORIGIN=*

# Docker
POSTGRES_USER=postgres
POSTGRES_PASSWORD=root
POSTGRES_DB=datastore
MONGO_USER=admin
MONGO_PASSWORD=admin123
EOF
            ;;
        dev)
            cat > "$file_name" << 'EOF'
NODE_ENV=development
PORT=3000
HOST=0.0.0.0

# Database
DATABASE_URL=postgresql://postgres:root@postgres:5432/datastore_dev?schema=public
MONGODB_URL=mongodb://admin:admin123@mongodb:27017/datastore_dev

# JWT
JWT_SECRET=dev-jwt-secret-key-change-in-production
JWT_REFRESH_SECRET=dev-refresh-secret-key-change-in-production

# OAuth2
GOOGLE_CLIENT_ID=your-google-client-id-dev
GOOGLE_CLIENT_SECRET=your-google-client-secret-dev
GOOGLE_CALLBACK_URL=https://dev.example.com/api/auth/google/callback
GITHUB_CLIENT_ID=your-github-client-id-dev
GITHUB_CLIENT_SECRET=your-github-client-secret-dev
GITHUB_CALLBACK_URL=https://dev.example.com/api/auth/github/callback

# Redis
REDIS_HOST=redis
REDIS_PORT=6379
REDIS_PASSWORD=

# Email
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=dev@example.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=dev@example.com

# AWS S3
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-aws-access-key-id-dev
AWS_SECRET_ACCESS_KEY=your-aws-secret-access-key-dev
AWS_S3_BUCKET=your-bucket-name-dev

# CORS
CORS_ORIGIN=https://dev.example.com,http://localhost:3000

# Docker
POSTGRES_USER=postgres
POSTGRES_PASSWORD=root
POSTGRES_DB=datastore_dev
MONGO_USER=admin
MONGO_PASSWORD=admin123
EOF
            ;;
        prod)
            cat > "$file_name" << 'EOF'
NODE_ENV=production
PORT=3000
HOST=0.0.0.0

# Database - CHANGE THESE IN PRODUCTION!
DATABASE_URL=postgresql://user:password@postgres:5432/datastore_prod?schema=public
MONGODB_URL=mongodb://admin:password@mongodb:27017/datastore_prod

# JWT - USE STRONG SECRETS!
JWT_SECRET=CHANGE-THIS-TO-STRONG-RANDOM-SECRET
JWT_REFRESH_SECRET=CHANGE-THIS-TO-STRONG-RANDOM-SECRET

# OAuth2
GOOGLE_CLIENT_ID=your-google-client-id-prod
GOOGLE_CLIENT_SECRET=your-google-client-secret-prod
GOOGLE_CALLBACK_URL=https://api.example.com/api/auth/google/callback
GITHUB_CLIENT_ID=your-github-client-id-prod
GITHUB_CLIENT_SECRET=your-github-client-secret-prod
GITHUB_CALLBACK_URL=https://api.example.com/api/auth/github/callback

# Redis
REDIS_HOST=redis
REDIS_PORT=6379
REDIS_PASSWORD=your-redis-password

# Email
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=noreply@example.com
EMAIL_PASSWORD=your-production-app-password
EMAIL_FROM=noreply@example.com

# AWS S3
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-aws-access-key-id-prod
AWS_SECRET_ACCESS_KEY=your-aws-secret-access-key-prod
AWS_S3_BUCKET=your-production-bucket

# CORS
CORS_ORIGIN=https://example.com,https://www.example.com

# Docker
POSTGRES_USER=postgres
POSTGRES_PASSWORD=CHANGE-THIS-IN-PRODUCTION
POSTGRES_DB=datastore_prod
MONGO_USER=admin
MONGO_PASSWORD=CHANGE-THIS-IN-PRODUCTION
EOF
            ;;
    esac
    
    echo "✅ ${file_name} created successfully!"
    echo ""
}

# Main menu
echo "Which environment file(s) would you like to create?"
echo ""
echo "1) Local (.env.local)"
echo "2) Development (.env.dev)"
echo "3) Production (.env.prod)"
echo "4) All environments"
echo "5) Exit"
echo ""

read -p "Enter your choice (1-5): " choice

case $choice in
    1)
        create_env_file "local"
        ;;
    2)
        create_env_file "dev"
        ;;
    3)
        create_env_file "prod"
        echo "⚠️  Remember to update the production secrets!"
        ;;
    4)
        create_env_file "local"
        create_env_file "dev"
        create_env_file "prod"
        echo "⚠️  Remember to update the production secrets!"
        ;;
    5)
        echo "Exiting..."
        exit 0
        ;;
    *)
        echo "Invalid choice. Exiting..."
        exit 1
        ;;
esac

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Review and update the created .env file(s) with your actual values"
echo "2. Install dependencies: npm install"
echo "3. Run migrations: npm run migration:run"
echo "4. Seed database: npm run seed"
echo "5. Start the server: npm run dev:local"
echo ""
echo "For Docker deployment:"
echo "  docker-compose --env-file .env.local up -d"
echo ""

