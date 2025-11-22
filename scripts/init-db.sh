#!/bin/bash

# Database Initialization Script
# This script initializes the database with migrations and seeders

echo "🗄️  Database Initialization Script"
echo "=================================="
echo ""

# Check if .env file exists
if [ ! -f ".env.local" ] && [ ! -f ".env.dev" ] && [ ! -f ".env.prod" ]; then
    echo "❌ No environment file found!"
    echo "Please create an environment file first:"
    echo "  bash scripts/setup-env.sh"
    exit 1
fi

# Function to run migrations
run_migrations() {
    echo "📦 Running database migrations..."
    npm run migration:run
    
    if [ $? -eq 0 ]; then
        echo "✅ Migrations completed successfully!"
    else
        echo "❌ Migrations failed!"
        exit 1
    fi
}

# Function to run seeders
run_seeders() {
    echo "🌱 Seeding database with dummy data..."
    npm run seed
    
    if [ $? -eq 0 ]; then
        echo "✅ Database seeded successfully!"
        echo "📝 10 dummy users have been created"
    else
        echo "❌ Seeding failed!"
        exit 1
    fi
}

# Main menu
echo "What would you like to do?"
echo ""
echo "1) Run migrations only"
echo "2) Run seeders only"
echo "3) Run migrations and seeders"
echo "4) Exit"
echo ""

read -p "Enter your choice (1-4): " choice

case $choice in
    1)
        run_migrations
        ;;
    2)
        run_seeders
        ;;
    3)
        run_migrations
        echo ""
        run_seeders
        ;;
    4)
        echo "Exiting..."
        exit 0
        ;;
    *)
        echo "Invalid choice. Exiting..."
        exit 1
        ;;
esac

echo ""
echo "🎉 Database initialization complete!"
echo ""
echo "Default user credentials:"
echo "  Email: john.doe@example.com"
echo "  Password: Password123!"
echo ""
echo "You can now start the server:"
echo "  npm run dev:local"
echo ""

