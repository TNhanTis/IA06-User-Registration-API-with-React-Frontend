#!/bin/bash

# User Registration System - Quick Start Guide

echo "================================================"
echo "User Registration System - Setup Guide"
echo "================================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v14 or higher."
    exit 1
fi

echo "✓ Node.js is installed: $(node --version)"
echo ""

# Backend Setup
echo "Setting up Backend..."
cd backend

if [ ! -d "node_modules" ]; then
    echo "Installing backend dependencies..."
    npm install
else
    echo "✓ Backend dependencies already installed"
fi

if [ ! -f ".env" ]; then
    echo "Creating .env file for backend..."
    cp .env.example .env
fi

echo "✓ Backend is ready!"
echo ""

# Frontend Setup
echo "Setting up Frontend..."
cd ../frontend

if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install
else
    echo "✓ Frontend dependencies already installed"
fi

echo "✓ Frontend is ready!"
echo ""

echo "================================================"
echo "Setup Complete! 🎉"
echo "================================================"
echo ""
echo "To start the application:"
echo ""
echo "1. Open two terminal windows"
echo ""
echo "2. In Terminal 1, run the backend:"
echo "   cd backend"
echo "   npm run start:dev"
echo ""
echo "3. In Terminal 2, run the frontend:"
echo "   cd frontend"
echo "   npm start"
echo ""
echo "4. Open http://localhost:3000 in your browser"
echo ""
echo "Make sure MongoDB is running!"
echo "================================================"
