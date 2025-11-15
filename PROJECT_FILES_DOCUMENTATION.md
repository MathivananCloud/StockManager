# Stock Manager - Project Files Documentation

**Date:** November 15, 2025  
**Project:** Stock Manager Application  
**Repository:** MathivananCloud/StockManager  
**Purpose:** Comprehensive documentation of all project files and their purposes

---

## Table of Contents

1. [Root Configuration Files](#root-configuration-files)
2. [Documentation Files](#documentation-files)
3. [Deployment & Orchestration Files](#deployment--orchestration-files)
4. [Backend Files](#backend-files)
5. [Frontend Files](#frontend-files)
6. [Script Files](#script-files)
7. [Directory Structure](#directory-structure)

---

## Root Configuration Files

### .gitignore
**Purpose:** Specifies files and directories to exclude from Git version control  
**Why Required:**
- Prevents sensitive data (credentials, secrets) from being committed
- Excludes build artifacts (target/, dist/, node_modules/)
- Keeps repository clean by ignoring IDE-specific files
- Reduces repository size by excluding generated files

**Key Exclusions:**
```
# Build outputs
target/
dist/
node_modules/

# IDE files
.vscode/
.idea/

# Logs and temporary files
*.log
.DS_Store

# Environment files
.env
```

---

### .dockerignore
**Purpose:** Specifies files to exclude when building Docker images  
**Why Required:**
- Reduces Docker image size by excluding unnecessary files
- Speeds up Docker build process
- Prevents sensitive files from being copied into Docker images
- Improves security by not including development-only files

**Key Exclusions:**
```
# Documentation
*.md
docs/

# Development files
.git/
.gitignore
node_modules/ (rebuilt in container)

# IDE and system files
.vscode/
.DS_Store
```

---

### .prompt
**Purpose:** Contains AI assistant context and project information  
**Why Required:**
- Provides consistent context for AI-assisted development
- Documents project structure and conventions
- Helps maintain coding standards
- Serves as quick reference for developers

---

## Documentation Files

### README.md
**Purpose:** Complete project documentation with quick start, development guide, and deployment instructions  
**Why Required:**
- Serves as the single source of truth for all project documentation
- Combines quick start guide for rapid setup
- Includes detailed development workflow
- Provides Docker deployment instructions
- Documents API endpoints with examples
- Contains GCP deployment steps
- Includes troubleshooting section
- Reduces documentation fragmentation

**Key Sections:**
- Quick Start (5 minutes)
- Features
- Prerequisites
- Project Structure
- Development Guide
- Docker Deployment
- API Endpoints
- Testing
- GCP Deployment
- Configuration
- Troubleshooting

**Consolidated From:**
- Previous README.md (basic overview)
- QUICKSTART.md (rapid setup guide)
- DEVELOPMENT.md (development workflow)
- DOCKER-LOCAL.md (Docker instructions)

---

### ARCHITECTURE.md
**Purpose:** Comprehensive system architecture and project summary  
**Why Required:**
- Documents complete system design
- Provides visual architecture diagrams
- Explains component interactions and data flow
- Describes security architecture
- Outlines deployment architecture
- Includes project completion status
- Details technology stack decisions
- Guides architectural understanding

**Key Sections:**
- Project Summary
- Architecture Diagrams
- Technology Stack
- Component Breakdown
- Data Flow
- Security Architecture
- Deployment Architecture
- API Endpoints Summary
- Performance Considerations
- Future Enhancements

**Consolidated From:**
- Previous ARCHITECTURE.md (architecture diagrams)
- PROJECT_SUMMARY.md (project overview and status)

---

### CONFIGURATION.md
**Purpose:** Configuration management documentation  
**Why Required:**
- Explains configuration profiles (local, prod)
- Documents environment variables
- Describes secret management
- Provides configuration examples
- Troubleshoots common configuration issues

**Covers:**
- Spring profiles (local vs production)
- Database configurations
- JWT settings
- CORS configuration
- Environment-specific settings

---

### GCP_DEPLOYMENT_REPORT.md
**Purpose:** Complete GCP deployment documentation and post-mortem  
**Why Required:**
- Documents deployment process
- Records issues encountered and solutions
- Provides deployment commands reference
- Tracks build iterations
- Serves as knowledge base for future deployments

**Key Sections:**
- Deployment activities timeline
- Technical challenges and resolutions
- Configuration details
- Cost estimation
- Lessons learned
- Future recommendations

---

### CHECKLIST.md
**Purpose:** Pre-deployment and development checklists  
**Why Required:**
- Ensures nothing is missed before deployment
- Standardizes quality checks
- Provides systematic review process
- Reduces deployment errors
- Documents verification steps

---

### PROJECT_FILES_DOCUMENTATION.md
**Purpose:** This document - comprehensive file inventory  
**Why Required:**
- Documents all project files
- Explains purpose of each file
- Helps new developers understand structure
- Serves as project reference guide
- Maintains project organization standards

---

## Deployment & Orchestration Files

### Dockerfile
**Purpose:** Multi-stage Docker image build configuration  
**Why Required:**
- Defines application containerization
- Ensures consistent runtime environment
- Optimizes image size through multi-stage builds
- Packages frontend and backend together
- Enables cloud deployment (Cloud Run)

**Stages:**
1. **Frontend Build Stage:** Compiles frontend assets with Node.js
2. **Backend Build Stage:** Builds Spring Boot JAR with Maven
3. **Runtime Stage:** Creates minimal production image with JRE only

**Key Features:**
```dockerfile
# Stage 1: Frontend (Node.js)
FROM node:24.4.1 AS frontend-build

# Stage 2: Backend (Maven + Java 17)
FROM maven:3.9.6-eclipse-temurin-17 AS backend-build

# Stage 3: Runtime (JRE only)
FROM eclipse-temurin:17-jre
```

---

### docker-compose.yml
**Purpose:** Local development orchestration with Docker  
**Why Required:**
- Simplifies local Docker setup
- Defines service configuration
- Manages environment variables
- Provides volume mounting for data persistence
- Enables one-command local deployment

**Configuration:**
```yaml
services:
  stock-manager:
    build: .
    ports:
      - "8080:8080"
    environment:
      - SPRING_PROFILES_ACTIVE=local
    volumes:
      - ./data:/app/data
```

---

### cloudbuild.yaml
**Purpose:** Google Cloud Build CI/CD pipeline configuration  
**Why Required:**
- Automates build process on GitHub push
- Defines deployment steps
- Manages container registry pushes
- Configures Cloud Run deployment
- Enables continuous deployment

**Build Steps:**
1. Build Docker image
2. Push to Google Container Registry
3. Deploy to Cloud Run with all configurations

**Key Features:**
- Tagged with commit SHA for traceability
- Automatic secret injection
- Cloud SQL connection configuration
- Environment variable management

---

## Backend Files

### pom.xml
**Location:** `backend/pom.xml`  
**Purpose:** Maven project configuration and dependency management  
**Why Required:**
- Defines project metadata (groupId, artifactId, version)
- Manages all Java dependencies
- Configures build plugins
- Specifies Java version (17)
- Enables Spring Boot packaging

**Key Dependencies:**
- Spring Boot 3.2.11 (Web, Data JPA, Security, Actuator)
- PostgreSQL Driver (production database)
- H2 Database (local development)
- JWT Library (jjwt 0.12.5)
- Cloud SQL Socket Factory (GCP integration)
- Lombok (reduces boilerplate)

---

### application.yml
**Location:** `backend/src/main/resources/application.yml`  
**Purpose:** Base Spring Boot configuration with common settings  
**Why Required:**
- Sets common configurations across all profiles
- Defines default server port (8080)
- Configures actuator endpoints
- Sets logging levels
- Provides default values for JWT and CORS
- Base configuration inherited by all profiles
- Reduces duplication across profile files

**Key Settings:**
```yaml
spring:
  application.name: stock-manager
  profiles.active: local (default)
  jpa.hibernate.ddl-auto: update

server:
  port: 8080

jwt:
  secret: ${JWT_SECRET:default-value}
  expiration: 86400000  # 24 hours

cors:
  allowed-methods: GET,POST,PUT,DELETE,OPTIONS
  allowed-headers: "*"
  allow-credentials: true
```

**Optimization:**
- Moved common JWT configuration here
- Moved common CORS settings here
- Moved server port configuration here
- Profiles only override what's different

---

### application-local.yml
**Location:** `backend/src/main/resources/application-local.yml`  
**Purpose:** Local development profile configuration (overrides only)  
**Why Required:**
- Configures H2 file-based database for local dev
- Enables H2 console for debugging
- Sets permissive CORS for local testing
- Shows SQL logs for development
- Overrides only local-specific settings

**Key Settings (Profile-Specific Only):**
```yaml
spring:
  datasource:
    url: jdbc:h2:file:./data/stockdb;AUTO_SERVER=TRUE
  h2:
    console.enabled: true
  jpa:
    database-platform: org.hibernate.dialect.H2Dialect
    show-sql: true

cors:
  allowed-origins: http://localhost:8081,http://localhost:9000
```

**Optimizations:**
- Removed duplicate JWT configuration (inherited from base)
- Removed duplicate CORS methods/headers (inherited from base)
- Removed duplicate server port (inherited from base)
- Only contains H2-specific and local development settings

---

### application-prod.yml
**Location:** `backend/src/main/resources/application-prod.yml`  
**Purpose:** Production profile configuration (overrides only)  
**Why Required:**
- Configures PostgreSQL Cloud SQL connection
- Disables H2 console for security
- Requires environment variables for secrets
- Sets production CORS origins
- Configures PostgreSQL dialect
- Overrides only production-specific settings

**Key Settings (Profile-Specific Only):**
```yaml
spring:
  datasource:
    url: ${DATABASE_URL:jdbc:postgresql:///...}
    driver-class-name: org.postgresql.Driver
  h2:
    console.enabled: false
  jpa:
    database-platform: org.hibernate.dialect.PostgreSQLDialect
    show-sql: false

jwt:
  secret: ${JWT_SECRET}  # Required from environment

cors:
  allowed-origins: ${CORS_ORIGINS}  # Required from environment
```

**Optimizations:**
- Removed duplicate JWT expiration (inherited from base)
- Removed duplicate CORS methods/headers (inherited from base)
- Removed duplicate server port (inherited from base)
- Only contains PostgreSQL-specific and production security settings

**Configuration Hierarchy:**
```
application.yml (base)
    ↓ inherits
application-local.yml (overrides for local)
    OR
application-prod.yml (overrides for production)
```

---

### mvnw & mvnw.cmd
**Location:** `backend/mvnw`, `backend/mvnw.cmd`  
**Purpose:** Maven wrapper scripts for cross-platform builds  
**Why Required:**
- Ensures consistent Maven version across environments
- No need to install Maven globally
- Works on Unix/Linux (mvnw) and Windows (mvnw.cmd)
- Automatically downloads correct Maven version
- Essential for Docker builds

---

### Maven Wrapper Files
**Location:** `backend/.mvn/wrapper/`  
**Purpose:** Maven wrapper configuration and JAR  
**Why Required:**
- Contains Maven wrapper JAR
- Defines Maven version to use
- Enables wrapper functionality
- Required by mvnw scripts

---

### Backend Source Files

#### StockManagerApplication.java
**Location:** `backend/src/main/java/com/stockmanager/StockManagerApplication.java`  
**Purpose:** Main Spring Boot application entry point  
**Why Required:**
- Bootstraps Spring Boot application
- Configures component scanning
- Enables auto-configuration
- Starts embedded Tomcat server

---

#### Controllers

##### AuthController.java
**Purpose:** Handles authentication endpoints  
**Why Required:**
- Provides `/api/auth/login` endpoint
- Validates user credentials
- Generates JWT tokens
- Returns authentication responses

**Endpoints:**
- `POST /api/auth/login` - User login

---

##### StockController.java
**Purpose:** Manages stock CRUD operations  
**Why Required:**
- Provides REST API for stock management
- Handles stock creation, retrieval, updates, deletion
- Enforces authentication (JWT required)
- Returns stock data in JSON format

**Endpoints:**
- `GET /api/stocks` - List all stocks
- `POST /api/stocks` - Create new stock
- `GET /api/stocks/{id}` - Get stock by ID
- `PUT /api/stocks/{id}` - Update stock
- `DELETE /api/stocks/{id}` - Delete stock

---

##### WebController.java
**Purpose:** Serves static HTML pages  
**Why Required:**
- Routes requests to frontend HTML files
- Handles `/` root path redirect
- Serves login.html and welcome.html
- Integrates frontend with backend

**Routes:**
- `GET /` → Redirects to `/login.html`
- `GET /login.html` → Login page
- `GET /welcome.html` → Welcome page

---

#### Entities

##### UserInfo.java
**Purpose:** JPA entity for user data  
**Why Required:**
- Maps to `userinfo` database table
- Stores user credentials and metadata
- Defines user schema (id, username, password, createdAt)
- Uses BCrypt for password hashing
- Required for authentication

**Fields:**
- `id` - Primary key (auto-generated)
- `username` - Unique user identifier
- `password` - BCrypt hashed password
- `createdAt` - Account creation timestamp

---

##### Stock.java
**Purpose:** JPA entity for stock data  
**Why Required:**
- Maps to `stock` database table
- Stores stock information
- Defines stock schema
- Enables JPA CRUD operations

**Fields:**
- `id` - Primary key
- `symbol` - Stock ticker symbol
- `name` - Company name
- `price` - Current stock price
- `quantity` - Number of shares

---

#### Repositories

##### UserInfoRepository.java
**Purpose:** Data access layer for users  
**Why Required:**
- Extends Spring Data JPA Repository
- Provides database operations for UserInfo
- Custom query: `findByUsername()`
- Used by authentication service

---

##### StockRepository.java
**Purpose:** Data access layer for stocks  
**Why Required:**
- Extends Spring Data JPA Repository
- Provides CRUD operations for Stock entity
- Auto-generates queries from method names
- Used by StockService

---

#### Services

##### UserDetailsServiceImpl.java
**Purpose:** Spring Security user details service  
**Why Required:**
- Implements UserDetailsService interface
- Loads user by username for authentication
- Integrates database with Spring Security
- Required for JWT authentication flow

---

##### StockService.java
**Purpose:** Business logic for stock management  
**Why Required:**
- Separates business logic from controllers
- Provides stock CRUD operations
- Handles data validation
- Can be extended with additional business rules

---

#### Security

##### SecurityConfig.java
**Purpose:** Spring Security configuration  
**Why Required:**
- Configures HTTP security
- Defines public vs protected endpoints
- Sets up JWT authentication filter
- Configures CORS
- Enables BCrypt password encoding

**Security Rules:**
- Public: `/api/auth/**`, `/login.html`, `/js/**`, `/css/**`, `/actuator/health`
- Protected: `/api/stocks/**`, `/welcome.html`
- CORS: Configured via application properties

---

##### JwtUtil.java
**Purpose:** JWT token utility class  
**Why Required:**
- Generates JWT tokens on successful login
- Validates JWT tokens on requests
- Extracts claims (username, userId) from tokens
- Configures token expiration (24 hours)
- Uses HS384 algorithm for signing

**Methods:**
- `generateToken()` - Create JWT with user claims
- `validateToken()` - Verify token signature and expiration
- `extractClaims()` - Parse token payload

---

##### JwtAuthenticationFilter.java
**Purpose:** JWT token validation filter  
**Why Required:**
- Intercepts all HTTP requests
- Extracts JWT from Authorization header
- Validates token and sets authentication context
- Runs before Spring Security authorization
- Enables stateless authentication

---

#### Configuration

##### DataInitializer.java
**Purpose:** Creates seed data on application startup  
**Why Required:**
- Initializes default user account
- Creates test user "Testuser" with password "Testuser123"
- Ensures application is immediately usable
- Only runs if user doesn't exist
- Enables testing without manual user creation

---

#### DTOs (Data Transfer Objects)

##### LoginRequest.java
**Purpose:** Request body for login endpoint  
**Why Required:**
- Defines expected login payload structure
- Validates username and password presence
- Type-safe API contracts
- Separates API model from entity model

---

##### LoginResponse.java
**Purpose:** Response body for successful login  
**Why Required:**
- Returns JWT token to client
- Includes username and userId
- Structured JSON response
- Client uses token for subsequent requests

---

##### StockRequest.java
**Purpose:** Request body for stock creation/update  
**Why Required:**
- Defines stock data structure for API
- Validates input data
- Separates API model from entity

---

##### StockResponse.java
**Purpose:** Response body for stock data  
**Why Required:**
- Controls what stock data is exposed
- Can exclude sensitive fields
- Consistent API response format

---

#### Tests

##### AuthControllerTest.java
**Purpose:** Unit tests for authentication  
**Why Required:**
- Verifies login endpoint functionality
- Tests successful and failed authentication
- Ensures JWT generation works
- Validates error handling
- Maintains code quality

---

##### StockServiceTest.java
**Purpose:** Unit tests for stock service  
**Why Required:**
- Tests business logic independently
- Verifies CRUD operations
- Uses mocked repositories
- Ensures service reliability
- Enables test-driven development

---

## Frontend Files

### package.json
**Location:** `frontend/package.json`  
**Purpose:** Node.js project configuration and dependencies  
**Why Required:**
- Defines frontend project metadata
- Lists npm dependencies (webpack, babel, etc.)
- Defines build scripts
- Specifies Node.js version compatibility
- Manages frontend build tools

**Key Scripts:**
```json
{
  "scripts": {
    "build": "webpack --mode production",
    "dev": "webpack --mode development --watch",
    "start": "webpack serve --mode development"
  }
}
```

**Key Dependencies:**
- Webpack 5 (module bundler)
- Babel (JavaScript transpiler)
- CSS Loader (CSS processing)
- HTML Webpack Plugin (HTML generation)

---

### webpack.config.js
**Location:** `frontend/webpack.config.js`  
**Purpose:** Webpack build configuration  
**Why Required:**
- Configures JavaScript bundling
- Sets up CSS processing
- Defines output structure
- Configures HTML generation
- Optimizes frontend assets

**Configuration:**
- Entry points: login.js, welcome.js
- Output: dist/ with hashed filenames
- Loaders: babel-loader, css-loader
- Plugins: HTMLWebpackPlugin, MiniCssExtractPlugin

---

### Frontend Source Files

#### login.html
**Location:** `frontend/src/login.html`  
**Purpose:** Login page template  
**Why Required:**
- Provides user interface for authentication
- Contains login form HTML structure
- Entry point for unauthenticated users
- Webpack generates final version with bundled JS/CSS

---

#### welcome.html
**Location:** `frontend/src/welcome.html`  
**Purpose:** Main application page template  
**Why Required:**
- Displays stock management interface
- Protected page (requires authentication)
- Contains stock CRUD UI elements
- Webpack generates final version

---

#### login.js
**Location:** `frontend/src/js/login.js`  
**Purpose:** Login page JavaScript logic  
**Why Required:**
- Handles login form submission
- Validates user input (username/password)
- Makes API call to `/api/auth/login`
- Stores JWT token in localStorage
- Redirects to welcome page on success
- Displays error messages
- Uses dynamic API_BASE_URL: `window.location.origin + '/api'`

**Key Functions:**
- Form validation
- API communication
- Token storage
- Error handling

---

#### welcome.js
**Location:** `frontend/src/js/welcome.js`  
**Purpose:** Main application JavaScript logic  
**Why Required:**
- Manages stock CRUD operations
- Fetches and displays stock list
- Handles add/edit/delete stock
- Includes JWT token in API requests
- Manages user session
- Handles logout functionality
- Uses dynamic API_BASE_URL

**Key Features:**
- Stock listing with refresh
- Add stock modal
- Edit stock functionality
- Delete confirmation
- Session management
- JWT authentication on all requests

---

#### common.css
**Location:** `frontend/src/css/common.css`  
**Purpose:** Shared CSS styles  
**Why Required:**
- Defines consistent styling across pages
- Provides responsive design
- Styles forms, buttons, tables
- Includes utility classes
- Ensures cohesive UI/UX

**Includes:**
- Color scheme
- Typography
- Form styles
- Button styles
- Layout utilities
- Responsive breakpoints

---

## Script Files

### run.sh
**Purpose:** Unified development startup script for Unix/Linux/Mac  
**Why Required:**
- Starts backend and frontend in parallel
- Accepts Spring profile as parameter (default: local)
- Opens browser automatically
- Monitors both processes
- Simplifies local development
- Provides clean shutdown
- Replaces need for multiple runner scripts

**Usage:**
```bash
./run.sh           # Uses local profile (default)
./run.sh prod      # Uses production profile
./run.sh dev       # Uses custom dev profile
```

**Functionality:**
```bash
# Starts backend with specified profile
# Starts frontend webpack dev server
# Opens browser to http://localhost:8080
# Monitors and stops both on exit
```

**Enhanced Features:**
- Profile parameter support
- Automatic dependency installation
- Health check verification
- Parallel service startup
- Graceful shutdown handling

---

### deploy.sh
**Purpose:** Automated deployment script (if exists)  
**Why Required:**
- Automates deployment steps
- Builds Docker image
- Pushes to container registry
- Deploys to Cloud Run
- Reduces manual errors
- Provides consistent deployment process

---

## Directory Structure

### Complete Project Tree

```
StockManager/
├── .git/                           # Git repository metadata
├── .vscode/                        # VS Code workspace settings
├── .gitignore                      # Git exclusions
├── .dockerignore                   # Docker build exclusions
├── .prompt                         # AI assistant context
│
├── README.md                       # Main documentation
├── PROJECT_SUMMARY.md              # Project overview
├── ARCHITECTURE.md                 # Architecture documentation
├── DEVELOPMENT.md                  # Development guide
├── CONFIGURATION.md                # Configuration guide
├── DOCKER-LOCAL.md                 # Docker local setup
├── QUICKSTART.md                   # Quick start guide
├── CHECKLIST.md                    # Deployment checklist
├── GCP_DEPLOYMENT_REPORT.md        # GCP deployment report
├── PROJECT_FILES_DOCUMENTATION.md  # This document
│
├── Dockerfile                      # Multi-stage Docker build
├── docker-compose.yml              # Local Docker orchestration
├── cloudbuild.yaml                 # GCP Cloud Build CI/CD
│
├── run.sh                          # Local dev startup (native)
├── run-local.sh                    # Local dev startup (Docker)
├── deploy.sh                       # Deployment script
│
├── backend/                        # Spring Boot backend
│   ├── .gitignore                  # Backend-specific Git exclusions
│   ├── pom.xml                     # Maven configuration
│   ├── mvnw                        # Maven wrapper (Unix)
│   ├── mvnw.cmd                    # Maven wrapper (Windows)
│   ├── .mvn/wrapper/               # Maven wrapper files
│   │
│   └── src/
│       ├── main/
│       │   ├── java/com/stockmanager/
│       │   │   ├── StockManagerApplication.java      # Main application
│       │   │   │
│       │   │   ├── controller/                       # REST controllers
│       │   │   │   ├── AuthController.java           # Authentication
│       │   │   │   ├── StockController.java          # Stock CRUD
│       │   │   │   └── WebController.java            # Static pages
│       │   │   │
│       │   │   ├── entity/                           # JPA entities
│       │   │   │   ├── UserInfo.java                 # User entity
│       │   │   │   └── Stock.java                    # Stock entity
│       │   │   │
│       │   │   ├── repository/                       # Data access
│       │   │   │   ├── UserInfoRepository.java
│       │   │   │   └── StockRepository.java
│       │   │   │
│       │   │   ├── service/                          # Business logic
│       │   │   │   ├── UserDetailsServiceImpl.java
│       │   │   │   └── StockService.java
│       │   │   │
│       │   │   ├── security/                         # Security components
│       │   │   │   ├── JwtUtil.java                  # JWT utilities
│       │   │   │   └── JwtAuthenticationFilter.java  # JWT filter
│       │   │   │
│       │   │   ├── config/                           # Configuration
│       │   │   │   ├── SecurityConfig.java           # Security config
│       │   │   │   └── DataInitializer.java          # Seed data
│       │   │   │
│       │   │   └── dto/                              # Data transfer objects
│       │   │       ├── LoginRequest.java
│       │   │       ├── LoginResponse.java
│       │   │       ├── StockRequest.java
│       │   │       └── StockResponse.java
│       │   │
│       │   └── resources/
│       │       ├── application.yml                    # Default config
│       │       ├── application-local.yml              # Local profile
│       │       └── application-prod.yml               # Production profile
│       │
│       └── test/
│           └── java/com/stockmanager/
│               ├── controller/
│               │   └── AuthControllerTest.java        # Auth tests
│               └── service/
│                   └── StockServiceTest.java          # Service tests
│
└── frontend/                       # Frontend application
    ├── .gitignore                  # Frontend-specific Git exclusions
    ├── package.json                # npm configuration
    ├── package-lock.json           # npm dependency lock
    ├── webpack.config.js           # Webpack build config
    │
    ├── dist/                       # Built frontend (generated)
    │   ├── login.html
    │   ├── welcome.html
    │   └── js/                     # Bundled JavaScript
    │
    └── src/                        # Source files
        ├── login.html              # Login page template
        ├── welcome.html            # Main app template
        │
        ├── js/
        │   ├── login.js            # Login page logic
        │   └── welcome.js          # Main app logic
        │
        └── css/
            └── common.css          # Shared styles
```

---

## File Categories Summary

### Essential Configuration (12 files)
- **Git:** `.gitignore`, `.dockerignore`
- **Build:** `pom.xml`, `package.json`, `webpack.config.js`
- **Docker:** `Dockerfile`, `docker-compose.yml`, `cloudbuild.yaml`
- **Spring:** `application.yml`, `application-local.yml`, `application-prod.yml`
- **Maven:** `mvnw`, `mvnw.cmd`, `.mvn/wrapper/*`

### Documentation (5 files - Consolidated)
- `README.md` - Complete documentation (includes quick start, development, Docker)
- `ARCHITECTURE.md` - System architecture and project summary
- `CONFIGURATION.md` - Configuration reference
- `CHECKLIST.md` - Verification checklist
- `GCP_DEPLOYMENT_REPORT.md` - Deployment report

**Removed Files:**
- ❌ `QUICKSTART.md` - Merged into README.md
- ❌ `DEVELOPMENT.md` - Merged into README.md
- ❌ `DOCKER-LOCAL.md` - Merged into README.md
- ❌ `PROJECT_SUMMARY.md` - Merged into ARCHITECTURE.md

### Backend Source (21 files)
- **Controllers:** 3 files (Auth, Stock, Web)
- **Entities:** 2 files (UserInfo, Stock)
- **Repositories:** 2 files
- **Services:** 2 files
- **Security:** 3 files (Config, JwtUtil, Filter)
- **Configuration:** 2 files (Security, DataInitializer)
- **DTOs:** 4 files (Login, Stock request/response)
- **Tests:** 2 files
- **Main:** 1 file (Application)

### Frontend Source (6 files)
- **HTML:** 2 files (login, welcome)
- **JavaScript:** 2 files (login.js, welcome.js)
- **CSS:** 1 file (common.css)
- **Config:** 1 file (webpack.config.js)

### Scripts (2 files - Consolidated)
- `run.sh` - Enhanced development runner (supports profile parameter)
- `deploy.sh` - Deployment script

**Removed Files:**
- ❌ `run-local.sh` - Functionality merged into run.sh

---

## Why This Structure?

### 1. Separation of Concerns
- **Backend** and **Frontend** clearly separated
- **Configuration** separated by environment (local/prod)
- **Documentation** separated by purpose (dev, deploy, arch)

### 2. Industry Best Practices
- **Maven Standard Directory Layout** for backend
- **Webpack Standard Structure** for frontend
- **Docker Multi-stage Builds** for optimization
- **Spring Boot Conventions** for configuration

### 3. Scalability
- Easy to add new controllers, services, entities
- Configuration profiles support multiple environments
- Documentation structure supports growth
- CI/CD ready with cloudbuild.yaml

### 4. Developer Experience
- **Quick Start:** run.sh gets you started immediately
- **Documentation:** Multiple levels for different needs
- **Testing:** Test files alongside source
- **Debugging:** H2 console and detailed logging in local profile

### 5. Deployment Readiness
- **Docker:** Containerized for any cloud platform
- **Cloud Build:** Automated CI/CD
- **Environment Separation:** Local vs Production configs
- **Security:** Secrets managed via Secret Manager

---

## File Creation Timeline

### Phase 1: Initial Project Setup
1. `backend/pom.xml` - Maven project initialization
2. `frontend/package.json` - npm project initialization
3. `.gitignore` - Git setup
4. `README.md` - Basic documentation

### Phase 2: Core Application
1. **Backend:** Controllers, Entities, Repositories, Services
2. **Frontend:** HTML, JS, CSS files
3. **Security:** JWT implementation
4. **Configuration:** Spring profiles

### Phase 3: Local Development
1. `Dockerfile` - Containerization
2. `docker-compose.yml` - Local orchestration
3. `run.sh` - Development script
4. `DOCKER-LOCAL.md` - Docker documentation

### Phase 4: Documentation
1. `ARCHITECTURE.md` - System design
2. `DEVELOPMENT.md` - Developer guide
3. `CONFIGURATION.md` - Config guide
4. `PROJECT_SUMMARY.md` - Overview

### Phase 5: Production Deployment
1. `application-prod.yml` - Production config
2. `cloudbuild.yaml` - CI/CD pipeline
3. `GCP_DEPLOYMENT_REPORT.md` - Deployment documentation
4. `CHECKLIST.md` - Quality assurance

---

## Maintenance Guidelines

### Regular Updates Required
- **Dependencies:** Update `pom.xml` and `package.json` regularly
- **Documentation:** Keep README and guides current
- **Security:** Update JWT secret, database passwords
- **Configuration:** Adjust CORS origins as needed

### Version Control
- **Commit Frequently:** Small, focused commits
- **Meaningful Messages:** Use conventional commits (feat, fix, docs)
- **Branch Strategy:** Feature branches for new work
- **Tags:** Tag releases (v1.0.0, v1.1.0)

### Documentation
- **Update on Changes:** Keep docs in sync with code
- **Add Examples:** Include code samples
- **Troubleshooting:** Document common issues
- **Architecture Decisions:** Record major changes

---

## Conclusion

This comprehensive file structure supports:
- ✅ **Rapid Development** - Clear structure, good tooling
- ✅ **Easy Onboarding** - Extensive documentation
- ✅ **Production Ready** - CI/CD, containerization, profiles
- ✅ **Maintainable** - Separation of concerns, best practices
- ✅ **Scalable** - Easy to extend and modify

**Total Files:** ~55 files (excluding generated/build artifacts)  
**Lines of Code:** ~2,500+ lines (backend + frontend)  
**Documentation:** ~4,000+ lines across 9 markdown files

---

**Document Version:** 1.0  
**Last Updated:** November 15, 2025  
**Maintained By:** Development Team

---

## Consolidation Summary (November 15, 2025)

### Changes Made

**Documentation Consolidation:**
- ✅ Merged `QUICKSTART.md`, `DEVELOPMENT.md`, `DOCKER-LOCAL.md` into `README.md`
- ✅ Merged `PROJECT_SUMMARY.md` into `ARCHITECTURE.md`
- ✅ Enhanced `run.sh` with profile parameter support
- ✅ Optimized `application*.yml` files to reduce duplication

**Files Removed:**
1. `QUICKSTART.md` - Content now in README.md Quick Start section
2. `DEVELOPMENT.md` - Content now in README.md Development section
3. `DOCKER-LOCAL.md` - Content now in README.md Docker Deployment section
4. `PROJECT_SUMMARY.md` - Content now in ARCHITECTURE.md Project Summary section
5. `run-local.sh` - Functionality now in `run.sh` with profile parameter

**Configuration Optimization:**
- `application.yml` - Now contains all common settings with defaults
- `application-local.yml` - Only H2-specific and local development overrides
- `application-prod.yml` - Only PostgreSQL-specific and production overrides

### Results

**Before:** 55 files, 9 documentation files  
**After:** 50 files, 5 documentation files  
**Reduction:** 5 files removed (~9%), 44% fewer documentation files

**Benefits:**
- Single source of truth for documentation
- Easier maintenance (update one file instead of multiple)
- Reduced duplication in configuration files
- Cleaner project structure
- Better developer experience

### Updated Usage

**Run Application:**
```bash
./run.sh           # Uses local profile (default)
./run.sh prod      # Uses production profile
```

**Documentation:**
- **Getting Started:** README.md → Quick Start section
- **Development:** README.md → Development section
- **Docker:** README.md → Docker Deployment section
- **Architecture:** ARCHITECTURE.md (includes project summary)
- **Configuration:** CONFIGURATION.md

