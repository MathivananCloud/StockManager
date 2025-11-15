# Stock Manager

A production-ready, full-stack Stock Manager web application built with Spring Boot 3.2 (Java 17) backend and vanilla JavaScript frontend (multi-page), featuring JWT authentication and deployable to Google Cloud Platform.

## 🚀 Quick Start (5 Minutes)

### Prerequisites Check
```bash
# Check Java version (should be 17)
java -version

# Check Node version (should be 24.4.1)
node -v

# Check npm version (should be 11.4.2)
npm -v
```

### Option 1: Using Run Script (Recommended)

```bash
# Run with local profile (default)
./run.sh

# Run with production profile
./run.sh prod
```

The script will:
- ✅ Build backend and frontend
- ✅ Start both services
- ✅ Open browser automatically

Access at: **http://localhost:8081**

### Option 2: Manual Start

**Terminal 1 - Backend:**
```bash
cd backend
./mvnw spring-boot:run
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
npm run start
```

### Login

Use the demo credentials:
- **Username:** `Testuser`
- **Password:** `Testuser123`

---

## 📋 Table of Contents

1. [Features](#-features)
2. [Prerequisites](#-prerequisites)
3. [Project Structure](#️-project-structure)
4. [Development](#-development)
5. [Running with Docker](#-docker-deployment)
6. [API Endpoints](#-api-endpoints)
7. [Testing](#-testing)
8. [GCP Deployment](#️-google-cloud-platform-deployment)
9. [Configuration](#️-configuration)
10. [Troubleshooting](#-troubleshooting)

---

## ✨ Features

### Frontend Features
- ✅ Multi-page architecture (login.html, welcome.html)
- ✅ Webpack bundling with hot-reload
- ✅ Real-time client-side validation
- ✅ Username validation: minimum 4 alphabet characters
- ✅ Password validation: 6+ alphanumeric with letter + digit
- ✅ Dynamic stock table with add/delete rows
- ✅ Quantity validation: integer only, positive
- ✅ Auto-calculated total price (quantity × buy price)
- ✅ JWT token management via localStorage
- ✅ Protected routes (redirect if not authenticated)
- ✅ Responsive layout for desktop/tablet
- ✅ Full CRUD operations with inline editing

### Backend Features
- ✅ Spring Boot 3.2 with Java 17
- ✅ JWT authentication with configurable expiration (24h default)
- ✅ Spring Security with stateless sessions
- ✅ H2 file-based database (local), PostgreSQL (production)
- ✅ Spring Data JPA repositories
- ✅ Bean Validation for request validation
- ✅ Server-side total price validation
- ✅ CORS configuration
- ✅ User ownership validation
- ✅ RESTful API design
- ✅ Health check endpoint via Actuator

---

## 📋 Prerequisites

### Required

- **Java 17** (JDK 17)
- **Maven 3.9+** (included via wrapper)
- **Node.js 24.4.1**
- **npm 11.4.2**

### Optional

- **Docker Desktop** (for containerization)
- **Google Cloud SDK** (for GCP deployment)

### Installation

**macOS:**
```bash
# Java 17
brew install openjdk@17

# Node.js 24.4.1
brew install node@24

# Docker Desktop
# Download from: https://www.docker.com/products/docker-desktop
```

**Verify Installation:**
```bash
java -version   # openjdk 17.x.x
node -v         # v24.4.1
npm -v          # 11.4.2
docker --version # Docker version 24.x.x
```

---

## 🏗️ Project Structure

```
StockManager/
├── backend/                          # Spring Boot 3.2 (Java 17)
│   ├── src/main/java/com/stockmanager/
│   │   ├── config/
│   │   │   ├── DataInitializer.java       # Seed user initialization
│   │   │   └── SecurityConfig.java        # Security & CORS config
│   │   ├── controller/
│   │   │   ├── AuthController.java        # Login/logout endpoints
│   │   │   ├── StockController.java       # Stock CRUD endpoints
│   │   │   └── WebController.java         # Static page routing
│   │   ├── dto/                           # Data Transfer Objects
│   │   ├── entity/
│   │   │   ├── UserInfo.java              # User entity
│   │   │   └── Stock.java                 # Stock entity
│   │   ├── repository/                    # Spring Data JPA
│   │   ├── security/
│   │   │   ├── JwtUtil.java               # JWT generation/validation
│   │   │   └── JwtAuthenticationFilter.java
│   │   ├── service/                       # Business logic
│   │   └── StockManagerApplication.java
│   ├── src/main/resources/
│   │   ├── application.yml                # Base configuration
│   │   ├── application-local.yml          # Local profile
│   │   └── application-prod.yml           # Production profile
│   ├── src/test/java/                     # Unit & integration tests
│   ├── pom.xml                            # Maven dependencies
│   └── mvnw                               # Maven wrapper
│
├── frontend/                         # Webpack + Vanilla JS
│   ├── src/
│   │   ├── css/
│   │   │   └── common.css                 # Shared styles
│   │   ├── js/
│   │   │   ├── login.js                   # Login logic
│   │   │   └── welcome.js                 # Stock management logic
│   │   ├── login.html                     # Login page
│   │   └── welcome.html                   # Main app page
│   ├── package.json                       # npm configuration
│   └── webpack.config.js                  # Webpack config
│
├── Dockerfile                        # Multi-stage build
├── docker-compose.yml                # Local Docker orchestration
├── cloudbuild.yaml                   # GCP Cloud Build config
├── run.sh                           # Development runner
├── deploy.sh                        # GCP deployment script
├── README.md                         # This file
├── ARCHITECTURE.md                   # System architecture
├── CONFIGURATION.md                  # Configuration guide
└── CHECKLIST.md                     # Deployment checklist
```

---

## 💻 Development

### Development Workflow

**1. Start Application:**
```bash
./run.sh          # Uses local profile (H2 database)
./run.sh prod     # Uses production profile (PostgreSQL)
```

**2. Access Points:**
- Frontend: http://localhost:8081
- Backend: http://localhost:8080
- H2 Console: http://localhost:8080/h2-console
- Health Check: http://localhost:8080/actuator/health

### Making Backend Changes

1. **Modify Java code** in `backend/src/main/java/com/stockmanager/`
2. **Spring Boot auto-reloads** (with spring-boot-devtools)
3. **Manual restart** if needed: Ctrl+C and re-run
4. **Run tests:**
   ```bash
   cd backend
   ./mvnw test
   ```

### Making Frontend Changes

1. **Modify files** in `frontend/src/`
2. **Webpack hot-reloads** automatically
3. **Browser refreshes** on save
4. **Build for production:**
   ```bash
   cd frontend
   npm run build
   ```

### Debugging

**Backend - H2 Console:**
1. Navigate to: http://localhost:8080/h2-console
2. JDBC URL: `jdbc:h2:file:./data/stockdb`
3. Username: `sa`
4. Password: (blank)

**View Data:**
```sql
SELECT * FROM USERINFO;
SELECT * FROM STOCK;
SELECT * FROM STOCK WHERE user_id = 1;
```

**Backend - Enable Debug Logging:**
```yaml
# application.yml
logging:
  level:
    com.stockmanager: DEBUG
```

**Frontend - Browser DevTools:**
- Console: Check for errors
- Network: Inspect API calls
- Application → LocalStorage: View JWT token

### Adding New Features

**Add New API Endpoint:**
1. Create DTO in `dto/`
2. Add service method in `service/`
3. Create controller endpoint in `controller/`
4. Update frontend JavaScript

**Add New Database Entity:**
1. Create entity class with `@Entity`
2. Create repository interface
3. H2 auto-creates table on startup

**Change Validation Rules:**
```java
// Backend (DTO)
@NotBlank(message = "Field is required")
@Min(value = 1, message = "Must be at least 1")
private Integer field;
```

```javascript
// Frontend (validation function)
function validateField(value) {
    if (!value || value.length < 5) {
        return ['Field must be at least 5 characters'];
    }
    return [];
}
```

---

## 🐳 Docker Deployment

### Prerequisites

**Install Docker Desktop (macOS):**
1. Download: https://www.docker.com/products/docker-desktop
2. Install and launch Docker Desktop
3. Verify:
   ```bash
   docker --version
   docker-compose --version
   ```

### Option 1: Using Docker (Single Container)

**Build Image:**
```bash
docker build -t stock-manager:latest .
```

**Run Container:**
```bash
docker run -d \
  --name stock-manager \
  -p 8080:8080 \
  -e JWT_SECRET=myLocalSecretKeyForDevelopment123456 \
  -e CORS_ORIGINS=http://localhost:8080 \
  stock-manager:latest
```

**Access:** http://localhost:8080

**Manage Container:**
```bash
# View logs
docker logs -f stock-manager

# Stop container
docker stop stock-manager

# Start container
docker start stock-manager

# Remove container
docker rm -f stock-manager
```

### Option 2: Using Docker Compose (Recommended)

The project includes a `docker-compose.yml` file:

```yaml
version: '3.8'

services:
  stock-manager:
    build: .
    container_name: stock-manager
    ports:
      - "8080:8080"
    environment:
      - JWT_SECRET=myLocalSecretKeyForDevelopment123456
      - CORS_ORIGINS=http://localhost:8080
      - SPRING_PROFILES_ACTIVE=local
    volumes:
      - stock-data:/app/data
    restart: unless-stopped

volumes:
  stock-data:
```

**Commands:**
```bash
# Start application
docker-compose up -d

# View logs
docker-compose logs -f

# Stop application
docker-compose down

# Rebuild after code changes
docker-compose up -d --build

# Stop and remove data
docker-compose down -v
```

### Docker Troubleshooting

**Port Already in Use:**
Change port mapping:
```bash
docker run -p 9090:8080 stock-manager:latest
# Access at: http://localhost:9090
```

**Rebuild After Changes:**
```bash
docker rmi stock-manager:latest
docker build -t stock-manager:latest .
docker-compose up -d --build
```

**Inspect Container:**
```bash
docker ps                           # List running containers
docker inspect stock-manager         # View details
docker exec -it stock-manager sh    # Shell access
```

---

## 📡 API Endpoints

### Authentication

#### Login
```http
POST /api/auth/login
Content-Type: application/json

Request:
{
  "username": "Testuser",
  "password": "Testuser123"
}

Response (200 OK):
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "username": "Testuser",
  "userId": 1
}

Error (401 Unauthorized):
{
  "error": "Invalid username or password"
}
```

#### Logout
```http
POST /api/auth/logout
Authorization: Bearer <token>

Response (200 OK):
{
  "message": "Logout successful"
}
```

### Stock Management

All stock endpoints require JWT authentication via `Authorization: Bearer <token>` header.

#### Get All Stocks
```http
GET /api/stocks
Authorization: Bearer <token>

Response (200 OK):
[
  {
    "id": 1,
    "stockName": "AAPL",
    "quantity": 10,
    "buyPrice": 150.00,
    "totalPrice": 1500.00,
    "createdAt": "2025-11-15T10:30:00",
    "updatedAt": "2025-11-15T10:30:00"
  }
]
```

#### Create Stocks
```http
POST /api/stocks
Authorization: Bearer <token>
Content-Type: application/json

Request (array of stocks):
[
  {
    "stockName": "AAPL",
    "quantity": 10,
    "buyPrice": 150.00,
    "totalPrice": 1500.00
  },
  {
    "stockName": "GOOGL",
    "quantity": 5,
    "buyPrice": 2800.00,
    "totalPrice": 14000.00
  }
]

Response (201 Created):
[
  {
    "id": 1,
    "stockName": "AAPL",
    "quantity": 10,
    "buyPrice": 150.00,
    "totalPrice": 1500.00,
    "createdAt": "2025-11-15T10:30:00",
    "updatedAt": "2025-11-15T10:30:00"
  }
]

Error (400 Bad Request):
{
  "error": "Total price mismatch for AAPL. Expected: 1500.00, Got: 1400.00"
}
```

#### Update Stock
```http
PUT /api/stocks/{id}
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "stockName": "AAPL",
  "quantity": 15,
  "buyPrice": 150.00,
  "totalPrice": 2250.00
}

Response (200 OK):
{
  "id": 1,
  "stockName": "AAPL",
  "quantity": 15,
  "buyPrice": 150.00,
  "totalPrice": 2250.00,
  "createdAt": "2025-11-15T10:30:00",
  "updatedAt": "2025-11-15T11:00:00"
}
```

#### Delete Stock
```http
DELETE /api/stocks/{id}
Authorization: Bearer <token>

Response (200 OK):
{
  "message": "Stock deleted successfully"
}

Error (400 Bad Request):
{
  "error": "Stock not found or unauthorized"
}
```

### Testing API with curl

```bash
# Login and capture token
TOKEN=$(curl -s -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"Testuser","password":"Testuser123"}' | jq -r '.token')

# Get all stocks
curl http://localhost:8080/api/stocks \
  -H "Authorization: Bearer $TOKEN"

# Create stock
curl -X POST http://localhost:8080/api/stocks \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '[{"stockName":"AAPL","quantity":10,"buyPrice":150.00,"totalPrice":1500.00}]'

# Update stock
curl -X PUT http://localhost:8080/api/stocks/1 \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"stockName":"AAPL","quantity":15,"buyPrice":150.00,"totalPrice":2250.00}'

# Delete stock
curl -X DELETE http://localhost:8080/api/stocks/1 \
  -H "Authorization: Bearer $TOKEN"
```

---

## 🧪 Testing

### Backend Tests

**Run all tests:**
```bash
cd backend
./mvnw test
```

**Run specific test:**
```bash
./mvnw test -Dtest=AuthControllerTest
./mvnw test -Dtest=StockServiceTest
```

**Test Coverage:**
- ✅ Authentication: login success, invalid credentials
- ✅ Stock validation: total price calculation, invalid data
- ✅ JWT: token generation and validation
- ✅ User ownership validation

### Frontend Manual Testing

**Checklist:**
- [ ] Login with valid credentials
- [ ] Login with invalid credentials (error shown)
- [ ] Username validation (4+ letters)
- [ ] Password validation (6+ alphanumeric)
- [ ] Add new stock row
- [ ] Auto-calculate total price
- [ ] Save stocks
- [ ] Edit saved stock
- [ ] Delete saved stock
- [ ] Clear all rows (UI only)
- [ ] Logout (redirects to login)

---

## ☁️ Google Cloud Platform Deployment

### Prerequisites

1. **Install Google Cloud SDK:**
   ```bash
   brew install google-cloud-sdk
   ```

2. **Authenticate:**
   ```bash
   gcloud auth login
   ```

3. **Set Project:**
   ```bash
   gcloud config set project YOUR_PROJECT_ID
   ```

### Option 1: Using Cloud Build (CI/CD - Recommended)

**1. Connect GitHub Repository:**
```bash
# Enable Cloud Build API
gcloud services enable cloudbuild.googleapis.com

# Connect repository via Cloud Console
# Go to Cloud Build > Triggers > Connect Repository
```

**2. Create Build Trigger:**
- Trigger on push to `main` branch
- Use `cloudbuild.yaml` configuration
- Set substitution variables:
  - `_JWT_SECRET`: Your production JWT secret
  - `_DB_PASSWORD`: Cloud SQL password

**3. Push to GitHub:**
```bash
git add .
git commit -m "Deploy to GCP"
git push origin main
```

Cloud Build automatically:
- ✅ Builds Docker image
- ✅ Pushes to Container Registry
- ✅ Deploys to Cloud Run
- ✅ Injects secrets from Secret Manager

### Option 2: Using Deployment Script

**1. Configure environment:**
```bash
export GCP_PROJECT_ID=your-project-id
export GCP_REGION=us-central1
export JWT_SECRET=your-production-secret-key
```

**2. Make script executable:**
```bash
chmod +x deploy.sh
```

**3. Run deployment:**
```bash
./deploy.sh
```

### Option 3: Manual Deployment

**1. Build and push image:**
```bash
# Set project
export PROJECT_ID=your-project-id

# Build image
docker build -t gcr.io/$PROJECT_ID/stock-manager:latest .

# Push to Container Registry
docker push gcr.io/$PROJECT_ID/stock-manager:latest
```

**2. Deploy to Cloud Run:**
```bash
gcloud run deploy stock-manager \
  --image gcr.io/$PROJECT_ID/stock-manager:latest \
  --region us-central1 \
  --platform managed \
  --allow-unauthenticated \
  --set-env-vars "JWT_SECRET=your-secret,CORS_ORIGINS=*" \
  --memory 512Mi \
  --port 8080
```

**3. Get service URL:**
```bash
gcloud run services describe stock-manager \
  --region us-central1 \
  --format 'value(status.url)'
```

### Production Database (Cloud SQL)

**1. Create Cloud SQL instance:**
```bash
gcloud sql instances create stock-manager-db \
  --database-version=POSTGRES_15 \
  --tier=db-f1-micro \
  --region=us-central1
```

**2. Create database:**
```bash
gcloud sql databases create stockdb \
  --instance=stock-manager-db
```

**3. Set password:**
```bash
gcloud sql users set-password postgres \
  --instance=stock-manager-db \
  --password=YOUR_SECURE_PASSWORD
```

**4. Update `application-prod.yml`:**
```yaml
spring:
  datasource:
    url: jdbc:postgresql:///stockdb?cloudSqlInstance=PROJECT:REGION:INSTANCE&socketFactory=com.google.cloud.sql.postgres.SocketFactory
    username: postgres
    password: ${DB_PASSWORD}
```

**5. Add dependency to `pom.xml`:**
```xml
<dependency>
  <groupId>org.postgresql</groupId>
  <artifactId>postgresql</artifactId>
</dependency>
<dependency>
  <groupId>com.google.cloud.sql</groupId>
  <artifactId>postgres-socket-factory</artifactId>
  <version>1.14.1</version>
</dependency>
```

### Environment Variables for Cloud Run

Configure via Cloud Console or CLI:

| Variable | Description | Required |
|----------|-------------|----------|
| `JWT_SECRET` | Strong secret for JWT signing | Yes |
| `CORS_ORIGINS` | Allowed origins (comma-separated) | Yes |
| `DB_PASSWORD` | Cloud SQL password | If using Cloud SQL |
| `SPRING_PROFILES_ACTIVE` | Spring profile (default: `default`) | No |

---

## ⚙️ Configuration

### Spring Profiles

**Local Profile (`application-local.yml`):**
- H2 file-based database
- H2 console enabled
- Permissive CORS for development
- SQL logging enabled
- Default JWT secret

**Production Profile (`application-prod.yml`):**
- PostgreSQL Cloud SQL
- H2 console disabled
- Restricted CORS
- SQL logging disabled
- Environment-based JWT secret

### Environment Variables

**Development (set in `application-local.yml`):**
```yaml
jwt:
  secret: mySecretKeyForJWTTokenGenerationAndValidation1234567890
  expiration: 86400000  # 24 hours

cors:
  allowed-origins: http://localhost:8081,http://localhost:9000
```

**Production (set via environment):**
```bash
export JWT_SECRET=your-production-secret-key-min-256-bits
export CORS_ORIGINS=https://your-domain.com
export SPRING_PROFILES_ACTIVE=prod
export DB_PASSWORD=your-cloud-sql-password
```

### Customization

**Change Seed User:**
Edit `backend/src/main/java/com/stockmanager/config/DataInitializer.java`:
```java
user.setUsername("YourUsername");
user.setPassword(passwordEncoder.encode("YourPassword"));
```

**Change Backend Port:**
Edit `application.yml`:
```yaml
server:
  port: 9090
```

**Change Frontend Port:**
Edit `webpack.config.js`:
```javascript
devServer: {
  port: 3000
}
```

**Update API URL:**
Edit `frontend/src/js/login.js` and `welcome.js`:
```javascript
const API_BASE_URL = window.location.origin + '/api';  // Dynamic
// const API_BASE_URL = 'http://localhost:8080/api';   // Static
```

---

## 🔧 Troubleshooting

### Common Issues

**Backend won't start:**
```bash
# Check Java version
java -version  # Should be 17

# Check port 8080
lsof -i :8080
kill -9 <PID>  # Kill process using port

# Clear Maven cache
cd backend
./mvnw clean
rm -rf ~/.m2/repository/com/stockmanager
```

**Frontend build fails:**
```bash
# Check Node version
node -v  # Should be 24.4.1

# Clear and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install

# Clear webpack cache
rm -rf dist
npm run build
```

**JWT authentication fails:**
- Verify token in localStorage (DevTools → Application)
- Check token expiration (default 24 hours)
- Ensure `Authorization: Bearer <token>` header is sent
- Verify JWT secret matches between environments

**CORS errors:**
- Verify backend CORS configuration includes frontend origin
- Check that `allow-credentials: true` is set
- For production, set specific origins (not `*`)

**H2 Database issues:**
```bash
# Delete database file
rm backend/data/stockdb.mv.db

# Restart application (recreates database)
cd backend
./mvnw spring-boot:run
```

**Docker container issues:**
```bash
# Check container logs
docker logs -f stock-manager

# Check container status
docker ps -a

# Restart container
docker restart stock-manager

# Remove and recreate
docker rm -f stock-manager
docker rmi stock-manager:latest
docker build -t stock-manager:latest .
docker run -d -p 8080:8080 stock-manager:latest
```

### Verification Commands

```bash
# Backend health
curl http://localhost:8080/actuator/health

# Test login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"Testuser","password":"Testuser123"}'

# Check frontend build
cd frontend && npm run build && ls dist/

# Verify Docker image
docker images | grep stock-manager
```

---

## 🔑 Security Best Practices

1. ✅ **Never commit secrets** - Use environment variables
2. ✅ **Use strong JWT secrets** - Minimum 256 bits
3. ✅ **Validate on both client and server** - Defense in depth
4. ✅ **Use HTTPS in production** - Enable SSL/TLS
5. ✅ **Keep dependencies updated** - Regular security patches
6. ✅ **Implement rate limiting** - Prevent abuse
7. ✅ **Restrict CORS origins** - No `*` in production
8. ✅ **Use BCrypt for passwords** - Never plain text

---

## 📚 Additional Documentation

- [ARCHITECTURE.md](ARCHITECTURE.md) - System architecture diagrams
- [CONFIGURATION.md](CONFIGURATION.md) - Detailed configuration guide
- [CHECKLIST.md](CHECKLIST.md) - Deployment checklist
- [GCP_DEPLOYMENT_REPORT.md](GCP_DEPLOYMENT_REPORT.md) - Deployment report
- [PROJECT_FILES_DOCUMENTATION.md](PROJECT_FILES_DOCUMENTATION.md) - File inventory

---

## 📄 License

This project is provided as-is for educational and development purposes.

---

## 👨‍💻 Contributors

Built with Spring Boot 3.2, Java 17, and vanilla JavaScript + Webpack.

**Happy Stock Managing! 📈**
