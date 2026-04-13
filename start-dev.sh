#!/bin/bash

# ServiceHub - Development Start Script
# Quick start for both backend and frontend servers

echo "════════════════════════════════════════════════════════════"
echo "  ServiceHub - Local Services Booking Platform"
echo "  Starting Development Environment"
echo "════════════════════════════════════════════════════════════"
echo ""

# Color codes
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed. Please install it first.${NC}"
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm is not installed. Please install Node.js first.${NC}"
    exit 1
fi

echo -e "${BLUE}✓ Node.js and npm found${NC}"
echo ""

# Check MongoDB
echo -e "${YELLOW}Checking MongoDB connection...${NC}"
if ! command -v mongosh &> /dev/null && ! command -v mongo &> /dev/null; then
    echo -e "${YELLOW}⚠️  MongoDB CLI not found locally. Using .env configuration.${NC}"
    echo -e "${YELLOW}   Make sure MongoDB is running (local or Atlas)${NC}"
else
    echo -e "${GREEN}✓ MongoDB CLI found${NC}"
fi
echo ""

# Backend setup
echo -e "${BLUE}Setting up BACKEND...${NC}"
if [ ! -d "backend" ]; then
    echo -e "${RED}❌ Backend directory not found${NC}"
    exit 1
fi

cd backend

if [ ! -d "node_modules" ]; then
    echo "Installing backend dependencies..."
    npm install
fi

if [ ! -f ".env" ]; then
    echo -e "${YELLOW}⚠️  Creating .env from .env.example${NC}"
    cp .env.example .env
    echo -e "${YELLOW}📝 Updated .env - Please configure MongoDB URI${NC}"
fi

echo -e "${GREEN}✓ Backend ready${NC}"
cd ..
echo ""

# Frontend setup
echo -e "${BLUE}Setting up FRONTEND...${NC}"
if [ ! -d "frontend" ]; then
    echo -e "${RED}❌ Frontend directory not found${NC}"
    exit 1
fi

cd frontend

if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install
fi

if [ ! -f ".env.local" ]; then
    echo -e "${YELLOW}⚠️  Creating .env.local from .env.example${NC}"
    cp .env.example .env.local
fi

echo -e "${GREEN}✓ Frontend ready${NC}"
cd ..
echo ""

# Summary
echo "════════════════════════════════════════════════════════════"
echo -e "${GREEN}✓ Setup Complete!${NC}"
echo "════════════════════════════════════════════════════════════"
echo ""
echo "To start development servers:"
echo ""
echo -e "${BLUE}Terminal 1 - Backend:${NC}"
echo "  cd backend"
echo "  npm run dev"
echo ""
echo -e "${BLUE}Terminal 2 - Frontend:${NC}"
echo "  cd frontend"
echo "  npm start"
echo ""
echo "Then navigate to: http://localhost:3000"
echo ""
echo -e "${YELLOW}Documentation:${NC}"
echo "  • Quick Start:        QUICK_START.md"
echo "  • Setup Guide:        SETUP_GUIDE.md"
echo "  • API Testing:        API_TESTING_GUIDE.md"
echo "  • Deployment:         DEPLOYMENT_GUIDE.md"
echo "  • File Structure:     FILE_STRUCTURE.md"
echo ""
echo "════════════════════════════════════════════════════════════"
