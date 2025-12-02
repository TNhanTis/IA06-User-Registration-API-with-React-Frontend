@echo off
REM User Registration System - Quick Start Guide

echo.
echo ================================================
echo User Registration System - Windows Setup
echo ================================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if errorlevel 1 (
    echo Error: Node.js is not installed or not in PATH.
    echo Please install Node.js v14 or higher from https://nodejs.org
    pause
    exit /b 1
)

echo Node.js installed: 
node --version
echo.

REM Backend Setup
echo Setting up Backend...
cd backend

if not exist "node_modules" (
    echo Installing backend dependencies...
    call npm install
) else (
    echo Backend dependencies already installed
)

if not exist ".env" (
    echo Creating .env file...
    copy .env.example .env
)

echo Backend is ready!
echo.

REM Frontend Setup
echo Setting up Frontend...
cd ..\frontend

if not exist "node_modules" (
    echo Installing frontend dependencies...
    call npm install
) else (
    echo Frontend dependencies already installed
)

echo Frontend is ready!
echo.

echo ================================================
echo Setup Complete!
echo ================================================
echo.
echo To start the application:
echo.
echo 1. Make sure MongoDB is running
echo.
echo 2. Open Command Prompt/PowerShell and run:
echo    cd backend
echo    npm run start:dev
echo.
echo 3. Open another Command Prompt/PowerShell and run:
echo    cd frontend
echo    npm start
echo.
echo 4. Open http://localhost:3000 in your browser
echo.
echo ================================================
echo.
pause
