#!/bin/bash

# Local Development Runner
# This script runs the application with the local profile

echo "Starting Stock Manager in LOCAL mode..."
echo "==========================================="

# Set local profile
export SPRING_PROFILES_ACTIVE=local

# Run the application
cd backend && ./mvnw spring-boot:run
