# Running Stock Manager with Docker Locally

## Prerequisites

### Install Docker Desktop for macOS

1. **Download Docker Desktop:**
   - Visit: https://www.docker.com/products/docker-desktop
   - Download the Mac version (Apple Silicon or Intel)

2. **Install:**
   - Open the downloaded `.dmg` file
   - Drag Docker to Applications folder
   - Launch Docker Desktop from Applications

3. **Verify Installation:**
   ```bash
   docker --version
   docker-compose --version
   ```

## Option 1: Using Docker (Single Container)

### Build the Docker Image

```bash
docker build -t stock-manager:latest .
```

This will:
- Build the frontend with Webpack
- Build the backend with Maven
- Create a production-ready image (~150MB)

### Run the Container

```bash
docker run -d \
  --name stock-manager \
  -p 8080:8080 \
  -e JWT_SECRET=myLocalSecretKeyForDevelopment123456 \
  -e CORS_ORIGINS=http://localhost:8080 \
  -e SPRING_PROFILES_ACTIVE=prod \
  stock-manager:latest
```

**Parameters:**
- `-d`: Run in detached mode (background)
- `--name`: Container name for easy reference
- `-p 8080:8080`: Map port 8080 from container to host
- `-e`: Set environment variables

### Access the Application

Open your browser to: **http://localhost:8080**

Login with:
- Username: `Test`
- Password: `Test123`

### View Logs

```bash
docker logs -f stock-manager
```

### Stop the Container

```bash
docker stop stock-manager
```

### Start Again

```bash
docker start stock-manager
```

### Remove Container

```bash
docker rm -f stock-manager
```

## Option 2: Using Docker Compose (Recommended)

### Create docker-compose.yml

Create a `docker-compose.yml` file in the project root:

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
      - SPRING_PROFILES_ACTIVE=prod
    volumes:
      - stock-data:/app/data
    restart: unless-stopped

volumes:
  stock-data:
```

### Start the Application

```bash
docker-compose up -d
```

### View Logs

```bash
docker-compose logs -f
```

### Stop the Application

```bash
docker-compose down
```

### Stop and Remove Data

```bash
docker-compose down -v
```

## Option 3: Development with Docker (Hot Reload)

For development with live code changes, use Docker with volume mounts:

### Create docker-compose.dev.yml

```yaml
version: '3.8'

services:
  backend:
    image: maven:3.9.6-eclipse-temurin-17
    container_name: stock-manager-backend
    working_dir: /app
    ports:
      - "8080:8080"
    volumes:
      - ./backend:/app
      - ~/.m2:/root/.m2
    environment:
      - SPRING_PROFILES_ACTIVE=local
    command: ./mvnw spring-boot:run

  frontend:
    image: node:24.4.1-alpine
    container_name: stock-manager-frontend
    working_dir: /app
    ports:
      - "8081:8081"
    volumes:
      - ./frontend:/app
    command: sh -c "npm install && npm run start"
```

### Run Development Mode

```bash
docker-compose -f docker-compose.dev.yml up
```

Access:
- Frontend: http://localhost:8081
- Backend: http://localhost:8080

## Troubleshooting

### Port Already in Use

If port 8080 is already in use, change the port mapping:

```bash
docker run -p 9090:8080 stock-manager:latest
```

Then access at: http://localhost:9090

### Database Issues

The H2 database is stored inside the container at `/app/data/stockdb`.

To persist data between container restarts, use a volume:

```bash
docker run -d \
  --name stock-manager \
  -p 8080:8080 \
  -v stock-data:/app/data \
  stock-manager:latest
```

### View Container Details

```bash
# List running containers
docker ps

# Inspect container
docker inspect stock-manager

# Execute commands inside container
docker exec -it stock-manager sh
```

### Rebuild After Code Changes

```bash
# Remove old image
docker rmi stock-manager:latest

# Rebuild
docker build -t stock-manager:latest .

# Restart container
docker rm -f stock-manager
docker run -d --name stock-manager -p 8080:8080 stock-manager:latest
```

## Quick Commands Reference

```bash
# Build image
docker build -t stock-manager:latest .

# Run container
docker run -d --name stock-manager -p 8080:8080 stock-manager:latest

# View logs
docker logs -f stock-manager

# Stop container
docker stop stock-manager

# Start container
docker start stock-manager

# Remove container
docker rm -f stock-manager

# Remove image
docker rmi stock-manager:latest

# Clean up everything
docker system prune -a
```

## Using Docker Compose (Simplest)

```bash
# Start
docker-compose up -d

# Stop
docker-compose down

# View logs
docker-compose logs -f

# Rebuild
docker-compose up -d --build
```

## Notes

- The Docker image uses the **production profile** by default
- H2 console is **disabled** in production profile for security
- For development with H2 console, use `run.sh` or `run-local.sh` instead
- The application runs on port **8080** inside the container
- Database persists in the container's `/app/data` directory
