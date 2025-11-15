# Stock Manager

A production-ready, full-stack Stock Manager web application built with Spring Boot 3.2 (Java 17) backend and vanilla JavaScript frontend (multi-page), featuring JWT authentication and deployable to Google Cloud Platform.

## 🚀 Features

- **Multi-page frontend** with webpack bundling (login and welcome pages)
- **JWT-based authentication** with token stored in localStorage
- **Full CRUD operations** for stock management
- **Real-time client-side validation**
- **Server-side validation** with Spring Boot
- **H2 local file database** for development
- **Responsive UI** for desktop and tablet
- **Production-ready** with Docker containerization
- **GCP deployment** support with Cloud Run

## 📋 Prerequisites

### Backend
- **Java 17** (JDK 17)
- **Maven 3.9+** (included via wrapper)

### Frontend
- **Node.js 24.4.1**
- **npm 11.4.2**

### Deployment
- **Docker** (for containerization)
- **Google Cloud SDK** (for GCP deployment)

## 🏗️ Project Structure

```
StockManager/
├── backend/                 # Spring Boot application
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/stockmanager/
│   │   │   │   ├── config/          # Security & data configuration
│   │   │   │   ├── controller/      # REST controllers
│   │   │   │   ├── dto/            # Data Transfer Objects
│   │   │   │   ├── entity/         # JPA entities
│   │   │   │   ├── repository/     # Spring Data repositories
│   │   │   │   ├── security/       # JWT utilities & filters
│   │   │   │   ├── service/        # Business logic
│   │   │   │   └── StockManagerApplication.java
│   │   │   └── resources/
│   │   │       ├── application.yml       # Base configuration
│   │   │       ├── application-local.yml # Local profile config
│   │   │       └── application-prod.yml  # Production profile config
│   │   └── test/                    # Unit & integration tests
│   ├── pom.xml
│   ├── mvnw
│   └── .gitignore
├── frontend/                # Webpack-based frontend
│   ├── src/
│   │   ├── css/
│   │   │   └── common.css  # Shared styles
│   │   ├── js/
│   │   │   ├── login.js    # Login logic + validation
│   │   │   └── welcome.js  # Stock management + CRUD
│   │   ├── login.html      # Login page
│   │   └── welcome.html    # Stock management page
│   ├── package.json
│   ├── webpack.config.js
│   └── .gitignore
├── Dockerfile              # Multi-stage Docker build
├── .dockerignore
├── cloudbuild.yaml         # Google Cloud Build config
├── deploy.sh              # GCP deployment script
├── run.sh                 # Combined dev runner
├── run-local.sh           # Local profile runner
├── README.md              # Complete documentation
├── QUICKSTART.md          # Quick start guide
├── DEVELOPMENT.md         # Development guide
├── CONFIGURATION.md       # Configuration guide
├── PROJECT_SUMMARY.md     # Project summary
├── ARCHITECTURE.md        # System architecture
├── CHECKLIST.md          # Requirements checklist
└── .gitignore
```

## 🚦 Getting Started

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Build the application:**
   ```bash
   ./mvnw clean install
   ```

3. **Run the application:**
   ```bash
   ./mvnw spring-boot:run
   ```

   The backend will start on `http://localhost:8080`

4. **Access H2 Console (optional):**
   - URL: `http://localhost:8080/h2-console`
   - JDBC URL: `jdbc:h2:file:./data/stockdb`
   - Username: `sa`
   - Password: (leave blank)

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run start
   ```

   The frontend will start on `http://localhost:8081`

4. **Build for production:**
   ```bash
   npm run build
   ```

   Production files will be in the `dist/` directory

5. **Serve production build:**
   ```bash
   npm run serve
   ```

   This will serve the production build on `http://localhost:9000`

## 🔐 Authentication

### Seed User Credentials

The application comes with a pre-configured demo user:

- **Username:** `Testuser`
- **Password:** `Testuser123`

### Changing Seed Credentials

To change the seed user, modify the `DataInitializer.java` file:

```java
// backend/src/main/java/com/stockmanager/config/DataInitializer.java
user.setUsername("YourUsername");
user.setPassword(passwordEncoder.encode("YourPassword"));
```

### Client-Side Validation Rules

**Username:**
- Must contain at least 4 alphabet characters
- Digits are allowed but don't count toward the 4-letter requirement

**Password:**
- At least 6 alphanumeric characters
- Must include at least one letter
- Must include at least one digit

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
  "username": "Test",
  "userId": 1
}

Error Response (401 Unauthorized):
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

Request:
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
  },
  ...
]

Error Response (400 Bad Request):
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

Error Response (400 Bad Request):
{
  "error": "Stock not found or unauthorized"
}
```

## 🧪 Running Tests

### Backend Tests

```bash
cd backend
./mvnw test
```

Test coverage includes:
- Authentication controller tests
- Stock service validation tests
- JWT token generation and validation

## 🐳 Docker Deployment

### Build Docker Image

```bash
docker build -t stock-manager:latest .
```

### Run Docker Container

```bash
docker run -p 8080:8080 \
  -e JWT_SECRET=your-secret-key-here \
  -e CORS_ORIGINS=* \
  stock-manager:latest
```

Access the application at `http://localhost:8080`

## ☁️ Google Cloud Platform Deployment

### Prerequisites

1. Install [Google Cloud SDK](https://cloud.google.com/sdk/docs/install)
2. Authenticate: `gcloud auth login`
3. Set your project: `gcloud config set project YOUR_PROJECT_ID`

### Option 1: Using Cloud Build (Recommended)

1. **Submit build to Cloud Build:**
   ```bash
   gcloud builds submit --config=cloudbuild.yaml
   ```

2. **Configure environment variables in `cloudbuild.yaml`:**
   ```yaml
   substitutions:
     _JWT_SECRET: 'your-production-secret-key'
   ```

### Option 2: Using Deployment Script

1. **Make script executable:**
   ```bash
   chmod +x deploy.sh
   ```

2. **Set environment variables:**
   ```bash
   export GCP_PROJECT_ID=your-project-id
   export GCP_REGION=us-central1
   export JWT_SECRET=your-production-secret-key
   ```

3. **Run deployment:**
   ```bash
   ./deploy.sh
   ```

### Option 3: Manual Deployment

1. **Build and push image:**
   ```bash
   docker build -t gcr.io/YOUR_PROJECT_ID/stock-manager:latest .
   docker push gcr.io/YOUR_PROJECT_ID/stock-manager:latest
   ```

2. **Deploy to Cloud Run:**
   ```bash
   gcloud run deploy stock-manager \
     --image gcr.io/YOUR_PROJECT_ID/stock-manager:latest \
     --region us-central1 \
     --platform managed \
     --allow-unauthenticated \
     --set-env-vars "JWT_SECRET=your-secret,CORS_ORIGINS=*" \
     --memory 512Mi \
     --port 8080
   ```

3. **Get service URL:**
   ```bash
   gcloud run services describe stock-manager --region us-central1 --format 'value(status.url)'
   ```

### Environment Variables for Production

Configure these environment variables in Cloud Run:

- `JWT_SECRET`: Strong secret key for JWT signing (required for production)
- `CORS_ORIGINS`: Comma-separated list of allowed origins (use `*` for testing)
- `SPRING_PROFILES_ACTIVE`: Spring profile (default: `default`)

### Production Database

For production, replace H2 with Cloud SQL:

1. **Create Cloud SQL instance (PostgreSQL):**
   ```bash
   gcloud sql instances create stock-manager-db \
     --database-version=POSTGRES_15 \
     --tier=db-f1-micro \
     --region=us-central1
   ```

2. **Update `application.yml`:**
   ```yaml
   spring:
     datasource:
       url: jdbc:postgresql:///<database-name>?cloudSqlInstance=<instance-connection-name>&socketFactory=com.google.cloud.sql.postgres.SocketFactory
       username: postgres
       password: ${DB_PASSWORD}
   ```

3. **Add dependency to `pom.xml`:**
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

## ⚙️ Configuration

### Backend Configuration (`application.yml`)

```yaml
jwt:
  secret: ${JWT_SECRET:default-secret-key}  # Override via environment variable
  expiration: 86400000  # 24 hours

cors:
  allowed-origins: ${CORS_ORIGINS:http://localhost:8081}
  allowed-methods: GET,POST,PUT,DELETE,OPTIONS
  allowed-headers: "*"
  allow-credentials: true

server:
  port: 8080
```

### Frontend Configuration

Update API base URL in `src/js/login.js` and `src/js/welcome.js`:

```javascript
const API_BASE_URL = 'http://localhost:8080/api';  // Development
// const API_BASE_URL = '/api';  // Production (same origin)
```

## 🎯 Features Breakdown

### Frontend Features

- ✅ Multi-page architecture (login.html, welcome.html)
- ✅ Real-time client-side validation
- ✅ Username validation: minimum 4 alphabet characters
- ✅ Password validation: 6+ alphanumeric with letter + digit
- ✅ Dynamic stock table with add/delete rows
- ✅ Quantity validation: integer only, positive
- ✅ Auto-calculated total price (quantity × buy price)
- ✅ JWT token management via localStorage
- ✅ Protected routes (redirect if not authenticated)
- ✅ Inline validation errors
- ✅ Server error handling and display
- ✅ Responsive layout for desktop/tablet
- ✅ Save/Clear ALL/Logout functionality
- ✅ Edit previously saved stocks
- ✅ Delete individual stocks

### Backend Features

- ✅ Spring Boot 3.2 with Java 17
- ✅ JWT authentication with configurable expiration
- ✅ Spring Security with stateless sessions
- ✅ H2 in-memory database
- ✅ Spring Data JPA repositories
- ✅ Request validation with Bean Validation
- ✅ Server-side total price validation
- ✅ CORS configuration
- ✅ User ownership validation (stocks belong to user)
- ✅ RESTful API design
- ✅ Comprehensive error handling
- ✅ Seed data initialization
- ✅ H2 console for development

## 📝 Development Notes

### Adding New Users

Users can be added programmatically through the `DataInitializer` or directly via H2 console:

```sql
INSERT INTO USERINFO (username, password) 
VALUES ('newuser', 'nes...');  
```

### JWT Token Configuration

The JWT token contains:
- `subject`: username
- `userId`: user ID (as claim)
- `iat`: issued at timestamp
- `exp`: expiration timestamp

Default expiration: 24 hours (configurable via `jwt.expiration`)

### CORS Configuration

For development, CORS allows `localhost:8081`, `localhost:9000`, and `localhost:3000`.

For production, update `CORS_ORIGINS` environment variable with your domain.

## 🔧 Troubleshooting

### Backend won't start
- Check Java version: `java -version` (should be 17)
- Ensure port 8080 is not in use: `lsof -i :8080`

### Frontend build fails
- Check Node version: `node -v` (should be 24.4.1)
- Clear node_modules: `rm -rf node_modules && npm install`

### JWT authentication fails
- Verify token is stored in localStorage
- Check token expiration (default 24 hours)
- Ensure `Authorization: Bearer <token>` header is sent

### CORS errors
- Verify backend CORS configuration includes frontend origin
- Check that credentials are allowed in CORS config

## 📄 License

This project is provided as-is for educational and development purposes.

## 👨‍💻 Development Team

Built with Spring Boot 3.2, Java 17, and vanilla JavaScript + Webpack by Mathi, Co-Pilot with Sonnet 4.5.

---

**Happy Stock Managing! 📈**
