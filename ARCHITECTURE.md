# Stock Manager - System Architecture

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
│  │  - password              │      └─│  - stock_name            │            │
│  │                          │        │  - quantity              │            │
│  │  Seed:                   │        │  - buy_price             │            │
│  │    Varsid/Varsid123      │        │  - total_price           │            │
│  │                          │        │  - created_at            │            │
│  │                          │        │  - updated_at            │            │
│  └──────────────────────────┘        └──────────────────────────┘            │
│                                                                                │
│                      H2 File-Based Database                                   │
│              Local: jdbc:h2:file:./data/stockdb                              │
│              Production: -                     │
│                                                                                │
└────────────────────────────────────────────────────────────────────────────────┘


┌─────────────────────────────────────────────────────────────────────────┐
│                         DEPLOYMENT ARCHITECTURE                          │
└─────────────────────────────────────────────────────────────────────────┘

                              DEVELOPMENT
                              ──────────

      ┌─────────────┐                        ┌─────────────┐
      │   Browser   │                        │   Browser   │
      │ localhost:  │                        │ localhost:  │
      │    8081     │                        │    8081     │
      └──────┬──────┘                        └──────┬──────┘
             │                                      │
             │ API Calls                            │
             │                                      │
      ┌──────▼──────┐                        ┌──────▼──────┐
      │  Frontend   │                        │   Backend   │
      │  Webpack    │                        │Spring Boot  │
      │   Dev       │                        │    :8080    │
      │  Server     │◄───────CORS────────────│             │
      └─────────────┘                        └─────────────┘


                              PRODUCTION
                              ──────────

              ┌─────────────────────────────┐
              │    Google Cloud Platform     │
              │                              │
              │  ┌────────────────────────┐ │
              │  │   Cloud Run Service    │ │
              │  │                        │ │
              │  │  ┌──────────────────┐  │ │
              │  │  │  Docker          │  │ │
              │  │  │  Container       │  │ │
              │  │  │                  │  │ │
              │  │  │  ┌────────────┐  │  │ │
              │  │  │  │  Frontend  │  │  │ │
              │  │  │  │  (static)  │  │  │ │
              │  │  │  └────────────┘  │  │ │
              │  │  │                  │  │ │
              │  │  │  ┌────────────┐  │  │ │
              │  │  │  │   Backend  │  │  │ │
              │  │  │  │ Spring Boot│  │  │ │
              │  │  │  └────────────┘  │  │ │
              │  │  │                  │  │ │
              │  │  └──────────────────┘  │ │
              │  │                        │ │
              │  └────────────────────────┘ │
              │              │               │
              │              │ Optional      │
              │              ▼               │
              │  ┌────────────────────────┐ │
              │  │    Cloud SQL           │ │
              │  │    (PostgreSQL)        │ │
              │  └────────────────────────┘ │
              │                              │
              └──────────────┬───────────────┘
                             │
                             │ HTTPS
                             │
                      ┌──────▼──────┐
                      │   Users     │
                      │   Browser   │
                      └─────────────┘


┌─────────────────────────────────────────────────────────────────────────┐
│                         AUTHENTICATION FLOW                              │
└─────────────────────────────────────────────────────────────────────────┘

  Client                                          Server
    │                                               │
    │  POST /api/auth/login                         │
    │  {username, password}                         │
    ├──────────────────────────────────────────────►│
    │                                               │
    │                              1. Verify credentials
    │                              2. Generate JWT
    │                              3. Include userId, username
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
    │                              1. Verify JWT
    │                              2. Extract userId
    │                              3. Fetch user's stocks
    │                                               │
    │  [{stock1}, {stock2}, ...]                    │
    │◄──────────────────────────────────────────────┤
    │                                               │


┌─────────────────────────────────────────────────────────────────────────┐
│                         VALIDATION FLOW                                  │
└─────────────────────────────────────────────────────────────────────────┘

  CLIENT-SIDE                                    SERVER-SIDE
  ───────────                                    ───────────

  Username:                                      Stock Name:
    • Count letters                                • @NotBlank
    • Must have 4+ letters                         • Non-empty
                                                   
  Password:                                      Quantity:
    • Length >= 6                                  • @NotNull
    • At least 1 letter                            • @Min(1)
    • At least 1 digit                             • Integer
                                                   
  Quantity:                                      Buy Price:
    • Integer only                                 • @NotNull
    • Positive                                     • @DecimalMin(0.01)
    • type="number"                                • Positive decimal
                                                   
  Buy Price:                                     Total Price:
    • Decimal                                      • Recalculated
    • Positive                                     • quantity × buyPrice
    • type="number"                                • Verified match
                                                   
  Total Price:                                   User Ownership:
    • Auto-calculated                              • Verify userId
    • quantity × buyPrice                          • Stock belongs to user
    • Real-time update


┌─────────────────────────────────────────────────────────────────────────┐
│                         TECHNOLOGY STACK                                 │
└─────────────────────────────────────────────────────────────────────────┘

  Frontend                Backend              Database            DevOps
  ────────                ───────              ────────            ──────

  • HTML5                 • Spring Boot 3.2    • H2 (dev)          • Docker
  • CSS3                  • Java 17            • PostgreSQL        • Cloud Build
  • JavaScript ES6+       • Spring Security      (prod)            • Cloud Run
  • Webpack 5            • Spring Data JPA                         • Bash scripts
  • Node.js 24.4.1       • JJWT 0.12.5
  • npm 11.4.2           • Lombok
                         • Bean Validation
                         • Maven 3.9.6
```

---

**Legend:**
- `►` : API Request
- `◄` : API Response
- `→` : Data Flow
- `┌─┐` : Component/Layer
- `│ │` : Container

**Ports:**
- Frontend Dev: 8081
- Frontend Prod: 9000
- Backend: 8080
- H2 Console: 8080/h2-console
