# Stage 1: Build frontend
FROM node:24.4.1-alpine AS frontend-build

WORKDIR /frontend

COPY frontend/package*.json ./
RUN npm install

COPY frontend/ ./
RUN npm run build

# Stage 2: Build backend
FROM maven:3.9.6-eclipse-temurin-17 AS backend-build

WORKDIR /backend

COPY backend/pom.xml ./
COPY backend/.mvn ./.mvn
COPY backend/mvnw ./

RUN ./mvnw dependency:go-offline -B

COPY backend/src ./src
RUN ./mvnw clean package -DskipTests

# Stage 3: Production image
FROM eclipse-temurin:17-jre

WORKDIR /app

# Install wget for healthcheck
RUN apt-get update && apt-get install -y wget && rm -rf /var/lib/apt/lists/*

# Copy backend JAR
COPY --from=backend-build /backend/target/*.jar app.jar

# Copy frontend build to serve as static resources
COPY --from=frontend-build /frontend/dist /app/static

# Create directory for static files
RUN mkdir -p /app/src/main/resources/static && \
    cp -r /app/static/* /app/src/main/resources/static/ || true

# Expose port
EXPOSE 8080

# Environment variables - MUST be provided at runtime for production
# For local testing with docker-compose, see docker-compose.yml
# Example for GCP Cloud Run: Set JWT_SECRET and CORS_ORIGINS in Secret Manager
ENV SPRING_PROFILES_ACTIVE=prod

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=40s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost:8080/actuator/health || exit 1

# Run application
ENTRYPOINT ["java", "-jar", "app.jar"]
