# E-Commerce Mini Application

Lightweight e-commerce backend demo (Hapi.js + SQLite + AJAX) with Docker support.

## Features
- Product catalog (list & view)
- Cart creation & item management
- Order creation with stock checks
- Minimal frontend (vanilla JS) to demo usage
- Dockerfile + docker-compose for containerized run

## Quick start (local)
1. Install dependencies:
   ```
   npm install
   ```
2. Create database schema:
   ```
   node db/migrate.js
   ```
3. Seed sample products:
   ```
   node db/seed.js
   ```
4. Start server:
   ```
   npm start
   ```
5. Visit: http://localhost:3000

## Docker (optional)
```
docker-compose up --build
```

## Project structure
- `db/` - schema, migration and seed scripts
- `src/` - server code, services and routes
- `frontend/` - minimal static UI
- `Dockerfile`, `docker-compose.yml`

## Notes
- This demo uses SQLite (`db/database.sqlite`). For production, switch to Postgres/MySQL.
- Add validation, authentication, and tests before production use.
