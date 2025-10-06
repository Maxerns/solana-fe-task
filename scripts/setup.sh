#!/bin/bash

echo "🚀 Setting up Solana Frontend Task..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v18 or higher."
    exit 1
fi

# Check if Go is installed
if ! command -v go &> /dev/null; then
    echo "❌ Go is not installed. Please install Go v1.19 or higher."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Install npm dependencies
echo "📦 Installing npm dependencies..."
npm install

# Clone backend if it doesn't exist
if [ ! -d "backend" ]; then
    echo "🔄 Cloning backend repository..."
    git submodule add https://github.com/u289-bit/trialtask.git backend
    git submodule update --init --recursive
else
    echo "✅ Backend already exists"
fi

# Setup Go backend
echo "🔧 Setting up Go backend..."
cd backend
go mod download
cd ..

echo "🎉 Setup complete!"
echo ""
echo "To start the application:"
echo "  npm run dev:full    # Run both frontend and backend"
echo ""
echo "Or run separately:"
echo "  npm run dev:backend # Start backend"
echo "  npm run dev         # Start frontend"
