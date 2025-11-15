# Stock Manager - Quick Start Guide

## 🚀 Quick Start (5 minutes)

### Prerequisites Check
```bash
# Check Java version (should be 17)
java -version

# Check Node version (should be 24.4.1)
node -v

# Check npm version (should be 11.4.2)
npm -v
```

### Step 1: Start Backend (Terminal 1)

```bash
cd backend
./mvnw spring-boot:run
```

Wait for:
```
Started StockManagerApplication in X.XXX seconds
Seed user 'Testuser' created successfully
```

Backend is ready at: `http://localhost:8080`

### Step 2: Start Frontend (Terminal 2)

```bash
cd frontend
npm install
npm run start
```

Frontend will open automatically at: `http://localhost:8081`

### Step 3: Login

Use the demo credentials:
- **Username:** `Testuser`
- **Password:** `Testuser123`

### Step 4: Manage Stocks

1. Click **"Add Row"** to add a new stock entry
2. Fill in:
   - Stock Name (e.g., "AAPL")
   - Quantity (integers only, e.g., 10)
   - Buy Price (e.g., 150.50)
   - Total Price will auto-calculate
3. Click **"Save"** to persist to database
4. Use **"Delete"** to remove individual stocks
5. Click **"Clear All"** to clear UI (doesn't delete from DB)

## ✅ Verification

### Test Backend
```bash
# Health check
curl http://localhost:8080/actuator/health

# H2 Console
open http://localhost:8080/h2-console
# JDBC URL: jdbc:h2:file:./data/stockdb
# Username: sa
# Password: (leave blank)
```

### Test API
```bash
# Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"Testuser","password":"Testuser123"}'

# Get stocks (replace TOKEN)
curl http://localhost:8080/api/stocks \
  -H "Authorization: Bearer TOKEN"
```

## 🔧 Common Issues

**Port already in use:**
```bash
# Kill process on port 8080
lsof -ti:8080 | xargs kill -9

# Kill process on port 8081
lsof -ti:8081 | xargs kill -9
```

**Maven wrapper not executable:**
```bash
chmod +x backend/mvnw
```

**Node modules issues:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

## 📦 Production Build

### Frontend Production Build
```bash
cd frontend
npm run build
npm run serve  # Serves on http://localhost:9000
```

### Backend with Production Profile
```bash
cd backend
./mvnw clean package
java -jar target/stock-manager-backend-1.0.0.jar
```

## 🐳 Docker Quick Start

```bash
# Build
docker build -t stock-manager:latest .

# Run
docker run -p 8080:8080 stock-manager:latest

# Access at http://localhost:8080
```

## 📚 Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Check API endpoints documentation
- Review GCP deployment instructions
- Customize seed data and credentials

---

**Need help?** Check the main README.md or troubleshooting section.
