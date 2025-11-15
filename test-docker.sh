#!/bin/bash

# Docker Container Testing Script
# This script validates that the Docker container is working correctly

set -e

echo "=================================="
echo "Docker Container Health Check"
echo "=================================="
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Test 1: Check if container is running
echo -e "${BLUE}Test 1: Checking if container is running...${NC}"
if docker ps | grep -q stock-manager; then
    echo -e "${GREEN}✓ Container is running${NC}"
else
    echo -e "${RED}✗ Container is not running${NC}"
    echo "Start container with: docker-compose up -d"
    exit 1
fi
echo ""

# Test 2: Check container logs for errors
echo -e "${BLUE}Test 2: Checking container logs for errors...${NC}"
if docker logs stock-manager 2>&1 | grep -q "Started StockManagerApplication"; then
    echo -e "${GREEN}✓ Application started successfully${NC}"
else
    echo -e "${RED}✗ Application may not have started correctly${NC}"
    echo "Check logs with: docker logs stock-manager"
fi
echo ""

# Test 3: Health check endpoint
echo -e "${BLUE}Test 3: Testing health check endpoint...${NC}"
sleep 5  # Wait for app to fully start
HEALTH_RESPONSE=$(curl -s http://localhost:8080/actuator/health || echo "failed")
if echo "$HEALTH_RESPONSE" | grep -q "UP"; then
    echo -e "${GREEN}✓ Health check passed${NC}"
    echo "Response: $HEALTH_RESPONSE"
else
    echo -e "${RED}✗ Health check failed${NC}"
    echo "Response: $HEALTH_RESPONSE"
fi
echo ""

# Test 4: Test login page is accessible
echo -e "${BLUE}Test 4: Testing login page accessibility...${NC}"
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:8080/login.html)
if [ "$HTTP_CODE" = "200" ]; then
    echo -e "${GREEN}✓ Login page accessible (HTTP $HTTP_CODE)${NC}"
else
    echo -e "${RED}✗ Login page not accessible (HTTP $HTTP_CODE)${NC}"
fi
echo ""

# Test 5: Test login API endpoint
echo -e "${BLUE}Test 5: Testing login API...${NC}"
LOGIN_RESPONSE=$(curl -s -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"Testuser","password":"Testuser123"}')

if echo "$LOGIN_RESPONSE" | grep -q "token"; then
    echo -e "${GREEN}✓ Login API working${NC}"
    TOKEN=$(echo "$LOGIN_RESPONSE" | grep -o '"token":"[^"]*"' | cut -d'"' -f4)
    echo "Token received: ${TOKEN:0:50}..."
else
    echo -e "${RED}✗ Login API failed${NC}"
    echo "Response: $LOGIN_RESPONSE"
fi
echo ""

# Test 6: Test authenticated endpoint (stocks)
if [ ! -z "$TOKEN" ]; then
    echo -e "${BLUE}Test 6: Testing authenticated stocks endpoint...${NC}"
    STOCKS_RESPONSE=$(curl -s http://localhost:8080/api/stocks \
      -H "Authorization: Bearer $TOKEN")
    
    if [ ! -z "$STOCKS_RESPONSE" ]; then
        echo -e "${GREEN}✓ Stocks endpoint accessible${NC}"
        echo "Response: $STOCKS_RESPONSE"
    else
        echo -e "${RED}✗ Stocks endpoint failed${NC}"
    fi
    echo ""
fi

# Test 7: Check database file is persisted
echo -e "${BLUE}Test 7: Checking database persistence...${NC}"
if docker exec stock-manager ls /app/data/stockdb.mv.db 2>/dev/null; then
    echo -e "${GREEN}✓ Database file exists and is persisted${NC}"
else
    echo -e "${RED}✗ Database file not found (may be using in-memory DB)${NC}"
fi
echo ""

# Test 8: Check environment variables
echo -e "${BLUE}Test 8: Checking environment variables...${NC}"
JWT_SECRET_SET=$(docker exec stock-manager printenv JWT_SECRET 2>/dev/null || echo "not set")
CORS_ORIGINS_SET=$(docker exec stock-manager printenv CORS_ORIGINS 2>/dev/null || echo "not set")
PROFILE_SET=$(docker exec stock-manager printenv SPRING_PROFILES_ACTIVE 2>/dev/null || echo "not set")

echo "JWT_SECRET: ${JWT_SECRET_SET:0:20}..."
echo "CORS_ORIGINS: $CORS_ORIGINS_SET"
echo "SPRING_PROFILES_ACTIVE: $PROFILE_SET"

if [ "$JWT_SECRET_SET" != "not set" ] && [ "$CORS_ORIGINS_SET" != "not set" ]; then
    echo -e "${GREEN}✓ Environment variables configured${NC}"
else
    echo -e "${RED}✗ Some environment variables missing${NC}"
fi
echo ""

# Test 9: Resource usage
echo -e "${BLUE}Test 9: Checking resource usage...${NC}"
docker stats stock-manager --no-stream --format "table {{.Container}}\t{{.CPUPerc}}\t{{.MemUsage}}"
echo ""

# Summary
echo "=================================="
echo -e "${GREEN}Testing Complete!${NC}"
echo "=================================="
echo ""
echo "Access the application at:"
echo "  Frontend: http://localhost:8080/login.html"
echo "  Backend API: http://localhost:8080/api"
echo "  Health: http://localhost:8080/actuator/health"
echo ""
echo "Useful commands:"
echo "  View logs:    docker-compose logs -f"
echo "  Stop app:     docker-compose down"
echo "  Restart:      docker-compose restart"
echo "  Shell access: docker exec -it stock-manager sh"
echo ""
