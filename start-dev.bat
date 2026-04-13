@echo off
REM ServiceHub - Development Start Script (Windows)
REM Quick start for both backend and frontend servers

echo.
echo ════════════════════════════════════════════════════════════
echo   ServiceHub - Local Services Booking Platform
echo   Starting Development Environment
echo ════════════════════════════════════════════════════════════
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install it first.
    pause
    exit /b 1
)

echo ✓ Node.js found: 
node --version
echo.

REM Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ npm is not installed. Please install Node.js first.
    pause
    exit /b 1
)

echo ✓ npm found
echo.

REM Backend setup
echo Setting up BACKEND...
if not exist "backend" (
    echo ❌ Backend directory not found
    pause
    exit /b 1
)

cd backend

if not exist "node_modules" (
    echo Installing backend dependencies...
    call npm install
)

if not exist ".env" (
    echo ⚠️  Creating .env from .env.example
    copy .env.example .env
    echo 📝 Updated .env - Please configure MongoDB URI
)

echo ✓ Backend ready
cd ..
echo.

REM Frontend setup
echo Setting up FRONTEND...
if not exist "frontend" (
    echo ❌ Frontend directory not found
    pause
    exit /b 1
)

cd frontend

if not exist "node_modules" (
    echo Installing frontend dependencies...
    call npm install
)

if not exist ".env.local" (
    echo ⚠️  Creating .env.local from .env.example
    copy .env.example .env.local
)

echo ✓ Frontend ready
cd ..
echo.

REM Summary
echo ════════════════════════════════════════════════════════════
echo ✓ Setup Complete!
echo ════════════════════════════════════════════════════════════
echo.
echo To start development servers:
echo.
echo Terminal 1 - Backend:
echo   cd backend
echo   npm run dev
echo.
echo Terminal 2 - Frontend:
echo   cd frontend
echo   npm start
echo.
echo Then navigate to: http://localhost:3000
echo.
echo Documentation:
echo   • Quick Start:        QUICK_START.md
echo   • Setup Guide:        SETUP_GUIDE.md
echo   • API Testing:        API_TESTING_GUIDE.md
echo   • Deployment:         DEPLOYMENT_GUIDE.md
echo   • File Structure:     FILE_STRUCTURE.md
echo.
echo ════════════════════════════════════════════════════════════
pause
