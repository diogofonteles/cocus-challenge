# Qanto Backend

Backend API for Qanto built with NestJS, Prisma and PostgreSQL.

## Setup

```bash
npm install
cp .env.example .env
npx prisma migrate dev
npx prisma db seed
npm run start:dev
```

## Documentation

Access Swagger at: http://localhost:3001/api/docs

## Structure

```
src/
├── modules/          # Feature modules
│   ├── auth/
│   ├── users/
│   ├── supermarkets/
│   ├── products/
│   ├── lists/
│   └── comparisons/
├── common/           # Shared utilities
├── config/           # Configuration
└── database/         # Migrations and seeds
```

## In development...

This project is in early implementation phase.
