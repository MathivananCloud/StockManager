#!/bin/bash

# Stock Manager - Run Both Backend and Frontend
# This script starts both the backend and frontend in separate processes
# Usage: ./run.sh [profile]
#   profile: local (default), prod, or any custom Spring profile

set -e

# Get profile from argument, default to 'local'
PROFILE=${1:-local}

echo "=================================="
echo "Stock Manager - Starting Application"
echo "Profile: $PROFILE"
echo "=================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "Stopping services..."
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null || true
    exit 0
}

trap cleanup EXIT INT TERM

# Check if backend directory exists
if [ ! -d "backend" ]; then
    echo "Error: backend directory not found. Run this script from the project root."
    exit 1
fi

# Check if frontend directory exists
if [ ! -d "frontend" ]; then
    echo "Error: frontend directory not found. Run this script from the project root."
    exit 1
fi

# Clean and build backend
echo -e "${BLUE}Cleaning and building backend...${NC}"
cd backend
./mvnw clean install -DskipTests
if [ $? -ne 0 ]; then
    echo "Backend build failed. Check for errors."
    exit 1
fi
echo -e "${GREEN}✓ Backend build successful${NC}"

# Start backend with specified profile
echo ""
echo -e "${BLUE}Starting backend with profile: $PROFILE...${NC}"
export SPRING_PROFILES_ACTIVE=$PROFILE
./mvnw spring-boot:run > ../backend.log 2>&1 &
BACKEND_PID=$!
cd ..

echo -e "${GREEN}✓ Backend starting on http://localhost:8080${NC}"
echo "  (Logs: backend.log)"

# Wait for backend to be ready
echo ""
echo "Waiting for backend to be ready..."
for i in {1..30}; do
    if curl -s http://localhost:8080/actuator/health > /dev/null 2>&1; then
        echo -e "${GREEN}✓ Backend is ready!${NC}"
        break
    fi
    if [ $i -eq 30 ]; then
        echo "Backend failed to start. Check backend.log for errors."
        exit 1
    fi
    sleep 2
done

# Install frontend dependencies if needed
if [ ! -d "frontend/node_modules" ]; then
    echo ""
    echo -e "${BLUE}Installing frontend dependencies...${NC}"
    cd frontend
    npm install
    cd ..
fi

# Clean and build frontend
echo ""
echo -e "${BLUE}Cleaning and building frontend...${NC}"
cd frontend
rm -rf dist
npm run build
if [ $? -ne 0 ]; then
    echo "Frontend build failed. Check for errors."
    cd ..
    kill $BACKEND_PID 2>/dev/null || true
    exit 1
fi
echo -e "${GREEN}✓ Frontend build successful${NC}"

# Start frontend
echo ""
echo -e "${BLUE}Starting frontend...${NC}"
npm run start > ../frontend.log 2>&1 &
FRONTEND_PID=$!
cd ..

echo -e "${GREEN}✓ Frontend starting on http://localhost:8081${NC}"
echo "  (Logs: frontend.log)"

echo ""
echo "=================================="
echo -e "${GREEN}Application is running!${NC}"
echo "=================================="
echo ""
echo "Frontend: http://localhost:8081"
echo "Backend:  http://localhost:8080"
echo "H2 Console: http://localhost:8080/h2-console"
echo ""
echo "Press Ctrl+C to stop both services"
echo ""

# Keep script running and monitor processes
while kill -0 $BACKEND_PID 2>/dev/null && kill -0 $FRONTEND_PID 2>/dev/null; do
    sleep 2
done

echo ""
echo "One or more services stopped unexpectedly."
exit 1
