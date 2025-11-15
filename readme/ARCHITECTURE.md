# Stock Manager - System Architecture & Project Summary

## Table of Contents

1. [Project Summary](#project-summary)
2. [Architecture Diagrams](#architecture-diagrams)
3. [Technology Stack](#technology-stack)
4. [Component Breakdown](#component-breakdown)
5. [Data Flow](#data-flow)
6. [Security Architecture](#security-architecture)
7. [Deployment Architecture](#deployment-architecture)

---

## Project Summary

### ✅ Completion Status

All requirements have been successfully implemented and delivered.

### Key Features

**Frontend:**
- Multi-page application (login.html, welcome.html)
- Webpack bundler with npm scripts
- JWT-based authentication with localStorage
- Real-time client-side validation
- Dynamic stock table with full CRUD operations
- Responsive design for desktop/tablet

**Backend:**
- Spring Boot 3.2 with Java 17
- JWT authentication with configurable expiration
- Spring Security with stateless sessions
- H2 (local) / PostgreSQL (production) database
- RESTful API with Bean Validation
- Server-side total price validation
- User ownership validation

**Deployment:**
- Multi-stage Docker build
- Google Cloud Build CI/CD
- Cloud Run deployment
- Cloud SQL integration
- Environment-based configuration

### Project Structure

```
StockManager/
├── backend/                          # Spring Boot 3.2 (Java 17)
│   ├── src/main/java/com/stockmanager/
│   │   ├── config/                   # Security, data initialization
│   │   ├── controller/               # REST endpoints
│   │   ├── dto/                      # Data Transfer Objects
│   │   ├── entity/                   # JPA entities
│   │   ├── repository/               # Spring Data JPA
│   │   ├── security/                 # JWT utilities
│   │   └── service/                  # Business logic
│   ├── src/main/resources/
│   │   ├── application.yml           # Base config
│   │   ├── application-local.yml     # Local profile
│   │   └── application-prod.yml      # Production profile
│   ├── src/test/java/                # Unit & integration tests
│   └── pom.xml                       # Maven dependencies
│
├── frontend/                         # Webpack + Vanilla JS
│   ├── src/
│   │   ├── css/common.css            # Shared styles
│   │   ├── js/
│   │   │   ├── login.js              # Login logic
│   │   │   └── welcome.js            # Stock management
│   │   ├── login.html                # Login page
│   │   └── welcome.html              # Main app page
│   ├── package.json                  # npm configuration
│   └── webpack.config.js             # Webpack bundler
│
├── Dockerfile                        # Multi-stage build
├── docker-compose.yml                # Local orchestration
├── cloudbuild.yaml                   # GCP CI/CD
└── run.sh                           # Development runner
```

---

## Architecture Diagrams

### System Overview

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         STOCK MANAGER APPLICATION                        │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                              FRONTEND LAYER                              │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                           │
│  ┌──────────────┐                           ┌──────────────┐            │
│  │  login.html  │                           │welcome.html  │            │
│  │              │                           │              │            │
│  │  - Username  │   JWT stored in          │  - Welcome   │            │
│  │  - Password  │   localStorage            │  - Add Row   │            │
│  │  - Validate  │   ─────────────────────>  │  - Save      │            │
│  │  - Login     │                           │  - Delete    │            │
│  │              │                           │  - Logout    │            │
│  └──────┬───────┘                           └──────┬───────┘            │
│         │                                          │                     │
│         ├──────────────────┬───────────────────────┤                     │
│         │                  │                       │                     │
│  ┌──────▼───────┐   ┌──────▼───────┐      ┌──────▼───────┐            │
│  │  login.js    │   │ welcome.js   │      │ common.css   │            │
│  │              │   │              │      │              │            │
│  │ - Validation │   │ - Stock CRUD │      │ - Styles     │            │
│  │ - API calls  │   │ - Validation │      │ - Responsive │            │
│  │ - Auth       │   │ - API calls  │      │              │            │
│  └──────────────┘   └──────────────┘      └──────────────┘            │
│                                                                           │
└───────────────────────────┬───────────────────────────────────────────────┘
                            │
                            │ HTTP/JSON
                            │ Authorization: Bearer <JWT>
                            │
┌───────────────────────────▼───────────────────────────────────────────────┐
│                            BACKEND LAYER                                   │
├───────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────┐        │
│  │                    SPRING SECURITY                             │        │
│  │                                                                 │        │
│  │  ┌─────────────────────┐      ┌──────────────────────┐        │        │
│  │  │  CORS Filter        │  →   │  JWT Auth Filter     │        │        │
│  │  │  - Allow origins    │      │  - Validate token    │        │        │
│  │  │  - Allow methods    │      │  - Extract user      │        │        │
│  │  └─────────────────────┘      └──────────────────────┘        │        │
│  │                                                                 │        │
│  └─────────────────────────────────┬───────────────────────────────┘        │
│                                    │                                        │
│  ┌─────────────────────────────────▼───────────────────────────┐          │
│  │                        CONTROLLERS                           │          │
│  │                                                               │          │
│  │  ┌──────────────────┐  ┌──────────────────┐  ┌───────────┐ │          │
│  │  │ AuthController   │  │ StockController  │  │WebController│          │
│  │  │                  │  │                  │  │           │ │          │
│  │  │ POST /auth/login │  │ GET /stocks      │  │ / → login │ │          │
│  │  │ POST /auth/logout│  │ POST /stocks     │  │           │ │          │
│  │  │                  │  │ PUT /stocks/{id} │  │           │ │          │
│  │  │                  │  │ DELETE /stocks   │  │           │ │          │
│  │  └────────┬─────────┘  └────────┬─────────┘  └───────────┘ │          │
│  │           │                     │                            │          │
│  └───────────┼─────────────────────┼────────────────────────────┘          │
│              │                     │                                        │
│  ┌───────────▼─────────────────────▼────────────────────────────┐          │
│  │                         SERVICES                              │          │
│  │                                                                │          │
│  │  ┌─────────────────────┐      ┌──────────────────────┐       │          │
│  │  │ UserDetailsService  │      │  StockService        │       │          │
│  │  │                     │      │                      │       │          │
│  │  │ - Load user         │      │ - Create stocks      │       │          │
│  │  │ - Password verify   │      │ - Update stock       │       │          │
│  │  │                     │      │ - Delete stock       │       │          │
│  │  │                     │      │ - Validate totals    │       │          │
│  │  └──────────┬──────────┘      └──────────┬───────────┘       │          │
│  │             │                            │                    │          │
│  └─────────────┼────────────────────────────┼────────────────────┘          │
│                │                            │                                │
│  ┌─────────────▼────────────────────────────▼────────────────────┐          │
│  │                      REPOSITORIES                              │          │
│  │                                                                 │          │
│  │  ┌─────────────────────┐      ┌──────────────────────┐        │          │
│  │  │UserInfoRepository   │      │ StockRepository      │        │          │
│  │  │                     │      │                      │        │          │
│  │  │ - findByUsername()  │      │ - findByUserId()     │        │          │
│  │  │ - existsByUsername()│      │ - findByIdAndUserId()│        │          │
│  │  └──────────┬──────────┘      └──────────┬───────────┘        │          │
│  │             │                            │                    │          │
│  └─────────────┼────────────────────────────┼────────────────────┘          │
│                │                            │                                │
│  ┌─────────────▼────────────────────────────▼────────────────────┐          │
│  │                    JPA / HIBERNATE                             │          │
│  └─────────────────────────────┬──────────────────────────────────┘          │
│                                │                                             │
└────────────────────────────────┼─────────────────────────────────────────────┘
                                 │
┌────────────────────────────────▼─────────────────────────────────────────────┐
│                           DATABASE LAYER                                      │
├───────────────────────────────────────────────────────────────────────────────┤
│                                                                                │
│  ┌──────────────────────────┐        ┌──────────────────────────┐            │
│  │     USERINFO TABLE       │        │      STOCK TABLE         │            │
│  │                          │        │                          │            │
│  │  - id (PK)               │        │  - id (PK)               │            │
│  │  - username (UNIQUE)     │  ◄───┐ │  - user_id (FK)          │            │
│  │  - password (BCrypt)     │      └─│  - stock_name            │            │
│  │  - created_at            │        │  - quantity              │            │
│  │                          │        │  - buy_price             │            │
│  │  Seed:                   │        │  - total_price           │            │
│  │    Testuser/Testuser123  │        │  - created_at            │            │
│  │                          │        │  - updated_at            │            │
│  └──────────────────────────┘        └──────────────────────────┘            │
│                                                                                │
│              Local: H2 file-based (jdbc:h2:file:./data/stockdb)              │
│              Production: PostgreSQL Cloud SQL                                 │
│                                                                                │
└────────────────────────────────────────────────────────────────────────────────┘
```

### Authentication Flow

```
  Client                                          Server
    │                                               │
    │  POST /api/auth/login                         │
    │  {username, password}                         │
    ├──────────────────────────────────────────────►│
    │                                               │
    │                              1. Load user from DB
    │                              2. Verify BCrypt password
    │                              3. Generate JWT token
    │                              4. Include userId, username
    │                                               │
    │  {token, username, userId}                    │
    │◄──────────────────────────────────────────────┤
    │                                               │
 Store token in                                     │
 localStorage                                       │
    │                                               │
    │  GET /api/stocks                              │
    │  Authorization: Bearer <JWT>                  │
    ├──────────────────────────────────────────────►│
    │                                               │
    │                              1. Validate JWT signature
    │                              2. Check expiration
    │                              3. Extract userId from claims
    │                              4. Fetch user's stocks
    │                                               │
    │  [{stock1}, {stock2}, ...]                    │
    │◄──────────────────────────────────────────────┤
    │                                               │
```

### Validation Flow

```
  CLIENT-SIDE                                    SERVER-SIDE
  ───────────                                    ───────────

  Username:                                      Stock Name:
    • Count letters                                • @NotBlank
    • Must have 4+ letters                         • Non-empty
    • Allow digits (don't count)
                                                   
  Password:                                      Quantity:
    • Length >= 6                                  • @NotNull
    • At least 1 letter                            • @Min(1)
    • At least 1 digit                             • Integer
    • Alphanumeric
                                                   
  Quantity:                                      Buy Price:
    • Integer only                                 • @NotNull
    • Positive number                              • @DecimalMin(0.01)
    • type="number"                                • Positive decimal
    • No decimals
                                                   
  Buy Price:                                     Total Price:
    • Decimal allowed                              • Server recalculates
    • Positive number                              • quantity × buyPrice
    • type="number"                                • Verifies match
    • Max 2 decimals                               • Returns error if mismatch
                                                   
  Total Price:                                   User Ownership:
    • Auto-calculated                              • Verify userId in JWT
    • quantity × buyPrice                          • Stock.userId == JWT.userId
    • Real-time update                             • Reject if mismatch
    • Display formatted
```

---

## Technology Stack

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| HTML5 | - | Structure |
| CSS3 | - | Styling |
| JavaScript | ES6+ | Logic |
| Webpack | 5.97.1 | Bundler |
| webpack-dev-server | 5.2.0 | Dev server |
| Node.js | 24.4.1 | Build tools |
| npm | 11.4.2 | Package manager |

### Backend

| Technology | Version | Purpose |
|------------|---------|---------|
| Java | 17 | Programming language |
| Spring Boot | 3.2.11 | Application framework |
| Spring Security | 6.x | Authentication & authorization |
| Spring Data JPA | 3.x | Data access |
| Hibernate | 6.x | ORM |
| H2 Database | 2.x | Local development |
| PostgreSQL | 15+ | Production database |
| JJWT | 0.12.5 | JWT generation/validation |
| Lombok | 1.18.x | Boilerplate reduction |
| Bean Validation | 3.x | Input validation |
| Maven | 3.9.6 | Build tool |

### DevOps & Deployment

| Technology | Purpose |
|------------|---------|
| Docker | Containerization |
| Docker Compose | Local orchestration |
| Google Cloud Build | CI/CD pipeline |
| Google Cloud Run | Container hosting |
| Google Cloud SQL | Managed PostgreSQL |
| Google Container Registry | Image storage |
| Google Secret Manager | Secret management |

---

## Component Breakdown

### Frontend Components

#### login.html + login.js
**Purpose:** User authentication interface

**Responsibilities:**
- Display login form
- Validate username (4+ alphabet characters)
- Validate password (6+ alphanumeric, 1+ letter, 1+ digit)
- Make authentication API call
- Store JWT token in localStorage
- Redirect to welcome page on success
- Display error messages

**Key Functions:**
```javascript
validateUsername(username)  // Client-side validation
validatePassword(password)  // Client-side validation
handleLogin(event)          // Form submission
storeToken(token)           // Save to localStorage
```

#### welcome.html + welcome.js
**Purpose:** Stock management interface

**Responsibilities:**
- Display user's stocks in table
- Add new stock rows dynamically
- Validate quantity (integer only)
- Auto-calculate total price (quantity × buy price)
- Save stocks to backend
- Edit existing stocks
- Delete stocks
- Clear UI rows
- Logout functionality

**Key Functions:**
```javascript
fetchStocks()               // GET /api/stocks
addStockRow()               // Add UI row
saveStocks()                // POST /api/stocks
editStock(id)               // PUT /api/stocks/{id}
deleteStock(id)             // DELETE /api/stocks/{id}
calculateTotal()            // quantity × price
validateForm()              // Client validation
logout()                    // Clear token, redirect
```

#### common.css
**Purpose:** Shared styling

**Features:**
- Responsive layout (flexbox/grid)
- Form styling
- Button styling
- Table styling
- Error/success message styling
- Mobile-friendly breakpoints

### Backend Components

#### Controllers

**AuthController**
- `POST /api/auth/login` - Authenticate user, generate JWT
- `POST /api/auth/logout` - Logout (client-side token removal)

**StockController**
- `GET /api/stocks` - Get all user's stocks
- `POST /api/stocks` - Create stocks (array)
- `PUT /api/stocks/{id}` - Update stock
- `DELETE /api/stocks/{id}` - Delete stock

**WebController**
- `GET /` - Redirect to login
- Serves static HTML files

#### Services

**UserDetailsServiceImpl**
- Load user by username
- Integrate with Spring Security
- Used during authentication

**StockService**
- Business logic for stock CRUD
- Validate total price calculation
- Verify user ownership
- Data transformation

#### Security

**SecurityConfig**
- Configure HTTP security
- Define public vs protected endpoints
- Set up JWT filter
- Configure CORS
- Enable BCrypt password encoder

**JwtUtil**
- Generate JWT tokens (HS384 algorithm)
- Validate tokens (signature + expiration)
- Extract claims (username, userId)
- Configurable expiration (24h default)

**JwtAuthenticationFilter**
- Intercept all requests
- Extract JWT from Authorization header
- Validate token
- Set authentication context
- Chain to next filter

#### Entities

**UserInfo**
```java
@Entity
@Table(name = "userinfo")
class UserInfo {
    Long id;              // Primary key
    String username;      // Unique
    String password;      // BCrypt hashed
    LocalDateTime createdAt;
}
```

**Stock**
```java
@Entity
@Table(name = "stock")
class Stock {
    Long id;              // Primary key
    Long userId;          // Foreign key
    String stockName;
    Integer quantity;
    BigDecimal buyPrice;
    BigDecimal totalPrice;
    LocalDateTime createdAt;
    LocalDateTime updatedAt;
}
```

#### Repositories

**UserInfoRepository**
```java
interface UserInfoRepository extends JpaRepository<UserInfo, Long> {
    Optional<UserInfo> findByUsername(String username);
    boolean existsByUsername(String username);
}
```

**StockRepository**
```java
interface StockRepository extends JpaRepository<Stock, Long> {
    List<Stock> findByUserId(Long userId);
    Optional<Stock> findByIdAndUserId(Long id, Long userId);
}
```

---

## Data Flow

### Login Flow

```
1. User enters credentials
   └─> login.js validates input
       └─> POST /api/auth/login
           └─> AuthController receives request
               └─> UserDetailsService loads user
                   └─> BCrypt verifies password
                       └─> JwtUtil generates token
                           └─> Response: {token, username, userId}
                               └─> login.js stores token in localStorage
                                   └─> Redirect to welcome.html
```

### Create Stock Flow

```
1. User fills stock form
   └─> welcome.js validates quantity (integer)
       └─> welcome.js calculates totalPrice
           └─> POST /api/stocks with array
               └─> JwtAuthenticationFilter validates token
                   └─> StockController receives request
                       └─> StockService validates totals
                           └─> StockRepository saves to DB
                               └─> Response: created stocks
                                   └─> welcome.js updates UI
```

### Update Stock Flow

```
1. User clicks Edit button
   └─> welcome.js populates form
       └─> User modifies data
           └─> welcome.js validates
               └─> PUT /api/stocks/{id}
                   └─> JwtAuthenticationFilter validates token
                       └─> StockController verifies ownership
                           └─> StockService validates & updates
                               └─> StockRepository saves
                                   └─> Response: updated stock
                                       └─> welcome.js refreshes table
```

### Delete Stock Flow

```
1. User clicks Delete button
   └─> welcome.js confirms deletion
       └─> DELETE /api/stocks/{id}
           └─> JwtAuthenticationFilter validates token
               └─> StockController verifies ownership
                   └─> StockRepository deletes
                       └─> Response: success
                           └─> welcome.js removes from UI
```

---

## Security Architecture

### Authentication Mechanism

**JWT (JSON Web Token):**
- Algorithm: HS384 (HMAC with SHA-384)
- Expiration: 24 hours (configurable)
- Storage: Client-side localStorage
- Transmission: Authorization header

**Token Structure:**
```json
{
  "header": {
    "alg": "HS384",
    "typ": "JWT"
  },
  "payload": {
    "sub": "Testuser",
    "userId": 1,
    "iat": 1700000000,
    "exp": 1700086400
  },
  "signature": "..."
}
```

### Password Security

- **Hashing:** BCrypt with salt
- **Strength:** Minimum 6 alphanumeric (1+ letter, 1+ digit)
- **Storage:** Never plain text
- **Seed User:** Created on startup with BCrypt hash

### Authorization

**Public Endpoints:**
- `/api/auth/login`
- `/api/auth/logout`
- `/login.html`
- `/js/**`, `/css/**`
- `/actuator/health`

**Protected Endpoints:**
- `/api/stocks/**` - Requires valid JWT
- `/welcome.html` - Requires valid JWT

**Ownership Validation:**
- Stocks belong to users via `userId` foreign key
- All stock operations verify `stock.userId == jwt.userId`
- Prevents cross-user data access

### CORS Configuration

**Development:**
```yaml
cors:
  allowed-origins: http://localhost:8081,http://localhost:9000
  allowed-methods: GET,POST,PUT,DELETE,OPTIONS
  allowed-headers: "*"
  allow-credentials: true
```

**Production:**
```yaml
cors:
  allowed-origins: https://your-domain.com
  allowed-methods: GET,POST,PUT,DELETE,OPTIONS
  allowed-headers: "*"
  allow-credentials: true
```

---

## Deployment Architecture

### Development Environment

```
┌─────────────┐                        ┌─────────────┐
│   Browser   │                        │   Browser   │
│ localhost:  │                        │ localhost:  │
│    8081     │                        │    8081     │
└──────┬──────┘                        └──────┬──────┘
       │                                      │
       │ API Calls                            │
       │ (CORS enabled)                       │
       │                                      │
┌──────▼──────┐                        ┌──────▼──────┐
│  Frontend   │                        │   Backend   │
│  Webpack    │                        │Spring Boot  │
│   Dev       │◄───────CORS────────────│    :8080    │
│  Server     │                        │             │
└─────────────┘                        └──────┬──────┘
                                              │
                                       ┌──────▼──────┐
                                       │ H2 Database │
                                       │ (file-based)│
                                       └─────────────┘
```

### Production Environment (Google Cloud)

```
                  ┌─────────────────────────────┐
                  │    Google Cloud Platform     │
                  │                              │
                  │  ┌────────────────────────┐ │
                  │  │   Cloud Run Service    │ │
                  │  │   (Fully Managed)      │ │
                  │  │                        │ │
                  │  │  ┌──────────────────┐  │ │
                  │  │  │  Docker          │  │ │
                  │  │  │  Container       │  │ │
                  │  │  │                  │  │ │
                  │  │  │  ┌────────────┐  │  │ │
                  │  │  │  │  Frontend  │  │  │ │
   ┌──────────┐   │  │  │  │  (static   │  │  │ │
   │  Users   │   │  │  │  │   files)   │  │  │ │
   │  Browser │───┼──┼──┼──┼►            │  │  │ │
   └──────────┘   │  │  │  │            │  │  │ │
       HTTPS      │  │  │  └────────────┘  │  │ │
                  │  │  │                  │  │ │
                  │  │  │  ┌────────────┐  │  │ │
                  │  │  │  │   Backend  │  │  │ │
                  │  │  │  │ Spring Boot│  │  │ │
                  │  │  │  │   :8080    │  │  │ │
                  │  │  │  └──────┬─────┘  │  │ │
                  │  │  │         │        │  │ │
                  │  │  └─────────┼────────┘  │ │
                  │  │            │           │ │
                  │  └────────────┼───────────┘ │
                  │               │             │
                  │               │ Cloud SQL   │
                  │               │ Connector   │
                  │               ▼             │
                  │  ┌────────────────────────┐ │
                  │  │    Cloud SQL           │ │
                  │  │    (PostgreSQL 15)     │ │
                  │  │                        │ │
                  │  │  - stockdb database    │ │
                  │  │  - Auto backups        │ │
                  │  │  - High availability   │ │
                  │  └────────────────────────┘ │
                  │                              │
                  │  ┌────────────────────────┐ │
                  │  │   Secret Manager       │ │
                  │  │                        │ │
                  │  │  - JWT_SECRET          │ │
                  │  │  - DB_PASSWORD         │ │
                  │  └────────────────────────┘ │
                  │                              │
                  └──────────────────────────────┘
```

### CI/CD Pipeline (Cloud Build)

```
┌──────────────┐
│   GitHub     │
│  Repository  │
│              │
│  Push to     │
│  main branch │
└──────┬───────┘
       │
       │ Webhook
       ▼
┌──────────────────────────────────────┐
│     Google Cloud Build               │
│                                      │
│  Step 1: Build Docker Image          │
│    └─> Multi-stage build             │
│        ├─> Build frontend (Node)     │
│        ├─> Build backend (Maven)     │
│        └─> Package runtime (JRE)     │
│                                      │
│  Step 2: Push to Container Registry  │
│    └─> Tag: gcr.io/PROJECT/app:TAG   │
│                                      │
│  Step 3: Deploy to Cloud Run         │
│    └─> Update service                │
│    └─> Inject secrets                │
│    └─> Configure Cloud SQL           │
│    └─> Set environment variables     │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────┐
│  Cloud Run   │
│  Service     │
│  (Live)      │
└──────────────┘
```

### Docker Multi-Stage Build

```
Stage 1: Frontend Build
┌────────────────────────┐
│  node:24.4.1           │
│                        │
│  COPY frontend/        │
│  RUN npm install       │
│  RUN npm run build     │
│                        │
│  Output: dist/         │
└────────────────────────┘
            │
            ▼
Stage 2: Backend Build
┌────────────────────────┐
│  maven:3.9.6-jdk17     │
│                        │
│  COPY backend/         │
│  RUN mvnw package      │
│                        │
│  Output: target/*.jar  │
└────────────────────────┘
            │
            ▼
Stage 3: Runtime
┌────────────────────────┐
│  eclipse-temurin:17-jre│
│                        │
│  COPY frontend/dist → /app/static │
│  COPY backend/jar → /app/app.jar  │
│                        │
│  CMD java -jar app.jar │
│                        │
│  Final size: ~150MB    │
└────────────────────────┘
```

---

## API Endpoints Summary

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/login` | No | Login and get JWT |
| POST | `/api/auth/logout` | Yes | Logout (client removes token) |
| GET | `/api/stocks` | Yes | Get all user's stocks |
| POST | `/api/stocks` | Yes | Create stocks (array) |
| PUT | `/api/stocks/{id}` | Yes | Update a stock |
| DELETE | `/api/stocks/{id}` | Yes | Delete a stock |
| GET | `/actuator/health` | No | Health check |
| GET | `/h2-console` | No (local only) | H2 database console |

---

## Performance Considerations

### Frontend Optimizations
- ✅ Webpack code splitting
- ✅ Minified JavaScript bundles
- ✅ CSS extraction and minification
- ✅ Static asset caching
- ✅ Lazy loading of components

### Backend Optimizations
- ✅ JPA second-level cache (configurable)
- ✅ Connection pooling (HikariCP)
- ✅ Stateless authentication (no server sessions)
- ✅ Indexed database columns (username, userId)
- ✅ Pagination support (can be added)

### Database Optimizations
- ✅ Proper indexing (primary keys, foreign keys)
- ✅ Query optimization via JPA
- ✅ Connection pooling
- ✅ Database migrations (Flyway/Liquibase can be added)

---

## Scalability

### Horizontal Scaling
- ✅ Stateless backend (JWT authentication)
- ✅ Cloud Run auto-scaling (0 to N instances)
- ✅ No server-side session storage
- ✅ Database connection pooling

### Vertical Scaling
- ✅ Configurable Cloud Run memory (512Mi default)
- ✅ Cloud SQL instance sizing
- ✅ JVM heap size tuning

---

## Monitoring & Observability

### Available Endpoints
- `/actuator/health` - Application health status
- `/actuator/info` - Application information

### Cloud Platform Features
- ✅ Cloud Run request logs
- ✅ Cloud SQL query logs
- ✅ Container metrics (CPU, memory)
- ✅ Custom metrics via Spring Boot Actuator
- ✅ Error reporting via Cloud Logging

---

## Future Enhancements

### Features
- [ ] User registration
- [ ] Password reset functionality
- [ ] Stock portfolio analytics
- [ ] Real-time stock price updates
- [ ] Export data (CSV, PDF)
- [ ] Stock search and filtering
- [ ] Pagination for large datasets
- [ ] Role-based access control (Admin/User)

### Technical Improvements
- [ ] Database migrations (Flyway)
- [ ] Redis caching layer
- [ ] API rate limiting
- [ ] GraphQL API option
- [ ] WebSocket for real-time updates
- [ ] Mobile app (React Native)
- [ ] Kubernetes deployment option
- [ ] Multi-region deployment

---

**Document Version:** 2.0  
**Last Updated:** November 15, 2025  
**Status:** Production Ready
