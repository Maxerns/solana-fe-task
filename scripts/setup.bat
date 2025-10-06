@echo off
echo 🚀 Setting up Solana Frontend Task...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js v18 or higher.
    pause
    exit /b 1
)

REM Check if Go is installed
go version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Go is not installed. Please install Go v1.19 or higher.
    pause
    exit /b 1
)

echo ✅ Prerequisites check passed

REM Install npm dependencies
echo 📦 Installing npm dependencies...
npm install

REM Clone backend if it doesn't exist
if not exist "backend" (
    echo 🔄 Cloning backend repository...
    git submodule add https://github.com/u289-bit/trialtask.git backend
    git submodule update --init --recursive
) else (
    echo ✅ Backend already exists
)

REM Setup Go backend
echo 🔧 Setting up Go backend...
cd backend
go mod download
cd ..

echo 🎉 Setup complete!
echo.
echo To start the application:
echo   npm run dev:full    # Run both frontend and backend
echo.
echo Or run separately:
echo   npm run dev:backend # Start backend
echo   npm run dev         # Start frontend
pause
