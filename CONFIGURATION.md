# Configuration Guide

## Overview

The Stock Manager application uses Spring Boot profiles to manage different configurations for local development and production environments.

## Profiles

### Local Profile (`local`)
- **File**: `application-local.yml`
- **Usage**: Development environment
- **Features**:
  - H2 console enabled at `/h2-console`
  - File-based H2 database at `./data/stockdb`
  - SQL logging enabled for debugging
  - Default JWT secret (not secure, for dev only)
  - CORS allows localhost ports: 8081, 9000, 3000

### Production Profile (`prod`)
- **File**: `application-prod.yml`
- **Usage**: Production deployment (GCP Cloud Run, Docker)
- **Features**:
  - H2 console disabled
  - SQL logging disabled
  - Requires environment variables for sensitive data
  - Database path: `/app/data/stockdb`
  - Stricter error handling (no binding errors exposed)

## Running with Profiles

### Local Development

```bash
# Using the convenience script
./run-local.sh

# Or manually
cd backend
SPRING_PROFILES_ACTIVE=local ./mvnw spring-boot:run

# Or with npm
npm run dev
```

### Production

```bash
# Docker (profile is set automatically)
docker build -t stock-manager .
docker run -p 8080:8080 \
  -e JWT_SECRET=your-production-secret \
  -e CORS_ORIGINS=https://yourdomain.com \
  stock-manager

# GCP Cloud Run (set in cloudbuild.yaml)
gcloud run deploy stock-manager \
  --set-env-vars SPRING_PROFILES_ACTIVE=prod,JWT_SECRET=your-secret
```

## Environment Variables

### Required in Production
- `JWT_SECRET`: Secret key for JWT token generation (must be set)
- `CORS_ORIGINS`: Comma-separated allowed origins

### Optional
- `DATABASE_URL`: Database connection URL (default: `jdbc:h2:file:/app/data/stockdb`)
- `DB_USERNAME`: Database username (default: `sa`)
- `DB_PASSWORD`: Database password (default: empty)
- `PORT`: Server port (default: `8080`)
- `JWT_EXPIRATION`: Token expiration in ms (default: `86400000` = 24h)

## Configuration Files

```
backend/src/main/resources/
├── application.yml         # Base configuration (common settings)
├── application-local.yml   # Local development overrides
└── application-prod.yml    # Production overrides
```

## Security Notes

1. **Never commit production secrets** to version control
2. Local profile uses a default JWT secret for convenience - this is **not secure** for production
3. Production profile **requires** `JWT_SECRET` environment variable
4. H2 console is disabled in production for security
5. Binding errors are hidden in production to avoid exposing internal details

## Switching Profiles

The active profile is controlled by the `SPRING_PROFILES_ACTIVE` environment variable:

```bash
# Set in environment
export SPRING_PROFILES_ACTIVE=local

# Or pass as system property
java -jar app.jar --spring.profiles.active=prod

# Or in application.yml (default)
spring:
  profiles:
    active: local  # Default if not overridden
```
