# Stock Manager - Development Guide

## 🛠️ Development Setup

### Initial Setup

1. **Clone or navigate to project:**
   ```bash
   cd /Users/mathivanan/Projects/StockManager
   ```

2. **Verify prerequisites:**
   ```bash
   java -version   # Should be 17
   node -v         # Should be 24.4.1
   npm -v          # Should be 11.4.2
   ```

3. **Start both services:**
   ```bash
   ./run.sh
   ```
   
   Or start individually:
   ```bash
   # Terminal 1 - Backend
   cd backend && ./mvnw spring-boot:run
   
   # Terminal 2 - Frontend
   cd frontend && npm install && npm run start
   ```

## 🔄 Development Workflow

### Making Backend Changes

1. **Modify Java code** in `backend/src/main/java/com/stockmanager/`
2. **Spring Boot auto-reloads** on save (if using spring-boot-devtools)
3. **Manual restart** if needed: Ctrl+C and re-run `./mvnw spring-boot:run`
4. **Run tests:**
   ```bash
   cd backend
   ./mvnw test
   ```

### Making Frontend Changes

1. **Modify files** in `frontend/src/`
2. **Webpack hot-reloads** automatically
3. **Browser refreshes** automatically on save
4. **Build production:**
   ```bash
   cd frontend
   npm run build
   ```

## 📁 File Organization

### Backend Structure
```
backend/src/main/java/com/stockmanager/
├── config/
│   ├── DataInitializer.java      # Database seeding
│   └── SecurityConfig.java       # Security & CORS
├── controller/
│   ├── AuthController.java       # Login/logout
│   ├── StockController.java      # Stock CRUD
│   └── WebController.java        # Web routes
├── dto/                           # Request/Response objects
├── entity/                        # JPA entities
├── repository/                    # Data access
├── security/                      # JWT utilities
└── service/                       # Business logic
```

### Frontend Structure
```
frontend/src/
├── css/
│   └── common.css                # Shared styles
├── js/
│   ├── login.js                  # Login page logic
│   └── welcome.js                # Stock management logic
├── login.html                    # Login page template
└── welcome.html                  # Welcome page template
```

## 🧪 Testing Guide

### Backend Unit Tests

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

**Add new test:**
1. Create test in `src/test/java/com/stockmanager/`
2. Use `@SpringBootTest` for integration tests
3. Use `@ExtendWith(MockitoExtension.class)` for unit tests

### Frontend Testing

**Manual testing checklist:**
- [ ] Login with valid credentials
- [ ] Login with invalid credentials
- [ ] Username validation (4+ letters)
- [ ] Password validation (6+ alphanumeric)
- [ ] Add new stock row
- [ ] Auto-calculate total price
- [ ] Save stocks
- [ ] Edit saved stock
- [ ] Delete saved stock
- [ ] Clear all rows
- [ ] Logout

**Test with curl:**
```bash
# Login
TOKEN=$(curl -s -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"Varsid","password":"Varsid123"}' | jq -r '.token')

# Get stocks
curl http://localhost:8080/api/stocks \
  -H "Authorization: Bearer $TOKEN"

# Create stock
curl -X POST http://localhost:8080/api/stocks \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '[{"stockName":"AAPL","quantity":10,"buyPrice":150.00,"totalPrice":1500.00}]'
```

## 🐛 Debugging

### Backend Debugging

**Enable debug logging:**
```yaml
# application.yml
logging:
  level:
    com.stockmanager: DEBUG
```

**View H2 database:**
1. Navigate to: http://localhost:8080/h2-console
2. JDBC URL: `jdbc:h2:file:./data/stockdb`
3. Username: `sa`
4. Password: (blank)

**Inspect JWT token:**
```bash
# Decode JWT at https://jwt.io
# Or use jq:
echo "TOKEN_HERE" | cut -d'.' -f2 | base64 -d | jq
```

### Frontend Debugging

**Browser DevTools:**
- Console: Check for errors
- Network: Inspect API calls
- Application → LocalStorage: View stored token

**Check webpack errors:**
```bash
cd frontend
npm run start
# Check terminal output for compilation errors
```

## 🔧 Common Development Tasks

### Add New API Endpoint

1. **Create DTO:**
   ```java
   // backend/src/main/java/com/stockmanager/dto/NewRequest.java
   @Data
   public class NewRequest {
       @NotBlank
       private String field;
   }
   ```

2. **Add service method:**
   ```java
   // backend/src/main/java/com/stockmanager/service/SomeService.java
   public void doSomething(NewRequest request) {
       // Implementation
   }
   ```

3. **Create controller endpoint:**
   ```java
   // backend/src/main/java/com/stockmanager/controller/SomeController.java
   @PostMapping("/api/something")
   public ResponseEntity<?> doSomething(@Valid @RequestBody NewRequest request) {
       // Implementation
   }
   ```

4. **Update frontend:**
   ```javascript
   // frontend/src/js/welcome.js
   async function callNewEndpoint() {
       const response = await fetch(`${API_BASE_URL}/something`, {
           method: 'POST',
           headers: {
               'Authorization': `Bearer ${token}`,
               'Content-Type': 'application/json'
           },
           body: JSON.stringify(data)
       });
   }
   ```

### Add New Database Entity

1. **Create entity:**
   ```java
   @Entity
   @Table(name = "NEW_TABLE")
   public class NewEntity {
       @Id
       @GeneratedValue(strategy = GenerationType.IDENTITY)
       private Long id;
       // Fields
   }
   ```

2. **Create repository:**
   ```java
   public interface NewRepository extends JpaRepository<NewEntity, Long> {
       // Custom queries
   }
   ```

3. **H2 will auto-create** table on startup (ddl-auto: create-drop)

### Modify Validation Rules

**Backend validation:**
```java
// In DTO
@NotBlank(message = "Custom error message")
@Min(value = 1, message = "Must be at least 1")
private Integer field;
```

**Frontend validation:**
```javascript
// In login.js or welcome.js
function validateField(value) {
    if (!value || value.length < 5) {
        return ['Field must be at least 5 characters'];
    }
    return [];
}
```

## 🚀 Building for Production

### Backend Production Build

```bash
cd backend
./mvnw clean package -DskipTests
java -jar target/stock-manager-backend-1.0.0.jar
```

### Frontend Production Build

```bash
cd frontend
npm run build
# Output in dist/

# Test production build
npm run serve
# Served at http://localhost:9000
```

### Docker Build

```bash
# Build image
docker build -t stock-manager:latest .

# Run container
docker run -p 8080:8080 \
  -e JWT_SECRET=production-secret \
  stock-manager:latest
```

## 🔑 Environment Variables

### Development
Set in `backend/src/main/resources/application.yml`:
```yaml
jwt:
  secret: dev-secret-key
  expiration: 86400000

cors:
  allowed-origins: http://localhost:8081,http://localhost:9000
```

### Production
Set via environment:
```bash
export JWT_SECRET=your-production-secret
export CORS_ORIGINS=https://your-domain.com
export SPRING_PROFILES_ACTIVE=prod
```

## 📊 Database Management

### View Data
```sql
-- Connect to H2 console: http://localhost:8080/h2-console

-- View all users
SELECT * FROM USERINFO;

-- View all stocks
SELECT * FROM STOCK;

-- View stocks for specific user
SELECT * FROM STOCK WHERE user_id = 1;
```

### Add Test Data
```sql
-- Add test user
INSERT INTO USERINFO (username, password) 
VALUES ('testuser', '$2a$10$...');  -- BCrypt hash

-- Add test stock
INSERT INTO STOCK (user_id, stock_name, quantity, buy_price, total_price)
VALUES (1, 'TEST', 10, 100.00, 1000.00);
```

## 🎨 Styling Changes

Edit `frontend/src/css/common.css`:

```css
:root {
  --primary-color: #2563eb;  /* Change primary color */
  --danger-color: #dc2626;   /* Change danger color */
}
```

Webpack will auto-reload changes.

## 📝 Code Style

### Java
- Use Lombok annotations (@Data, @NoArgsConstructor)
- DTOs for request/response
- Services for business logic
- Repositories for data access
- Proper exception handling

### JavaScript
- Use async/await for API calls
- Validate before API requests
- Display user-friendly error messages
- Use const/let, no var
- Modular functions

## 🔄 Git Workflow

```bash
# Check status
git status

# Add changes
git add .

# Commit
git commit -m "Description of changes"

# Push
git push origin main

# Create feature branch
git checkout -b feature/new-feature

# Merge back
git checkout main
git merge feature/new-feature
```

## 📚 Useful Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Spring Security](https://spring.io/projects/spring-security)
- [JWT.io](https://jwt.io)
- [Webpack Documentation](https://webpack.js.org)
- [H2 Database](https://www.h2database.com)

## ⚡ Performance Tips

1. **Backend:**
   - Use database indexes for frequently queried fields
   - Enable connection pooling
   - Cache frequently accessed data
   - Use pagination for large datasets

2. **Frontend:**
   - Minimize API calls
   - Debounce user input validation
   - Lazy load resources
   - Optimize bundle size

## 🛡️ Security Best Practices

1. **Never commit secrets** to git
2. **Use environment variables** for sensitive data
3. **Validate on both client and server**
4. **Use HTTPS in production**
5. **Keep dependencies updated**
6. **Use strong JWT secrets**
7. **Implement rate limiting** for APIs

---

Happy coding! 🚀
