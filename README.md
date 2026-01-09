# 🛒 Qanto - Supermarket Price Comparison Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)

> A modern and scalable platform for comparing supermarket prices, connecting cost-conscious consumers with stores seeking visibility.

## 📋 About the Project

**Qanto** is a fullstack web application that allows:

### For Consumers
- ✅ Create and manage shopping lists
- ✅ Compare prices across multiple supermarkets
- ✅ View price history over time
- ✅ Receive alerts when products reach desired prices
- ✅ Discover promotions near your location

### For Supermarkets
- ✅ Register and manage products
- ✅ Bulk import via CSV
- ✅ Highlight products and promotions
- ✅ Analytics on consumer behavior
- ✅ API for integration with existing systems

## 🎯 Value Proposition

**Qanto** solves the time and money problem consumers face when manually comparing prices, while offering supermarkets a data-driven marketing platform and qualified visibility.

## 🚀 Tech Stack

### Frontend
- **Next.js 14+** (App Router) - React framework with SSR
- **TypeScript** - Static typing
- **Tailwind CSS + shadcn/ui** - Modern styling
- **Zustand** - State management
- **React Query** - Data caching and synchronization

### Backend
- **NestJS** - Scalable Node.js framework
- **Prisma** - Modern ORM
- **PostgreSQL** - Relational database
- **Redis** - Cache and sessions
- **JWT** - Authentication

### Infrastructure
- **AWS** (Serverless-first)
  - Lambda (Backend)
  - RDS PostgreSQL Serverless v2
  - ElastiCache Redis
  - S3 (Assets)
  - CloudFront (CDN)
  - EventBridge (Async jobs)
- **Docker** - Containerization
- **GitHub Actions** - CI/CD

## 📁 Project Structure

```
qanto/
├── docs/                      # Complete documentation
│   ├── OVERVIEW.md
│   ├── MVP_IMPLEMENTATION.md
│   ├── database/              # Schemas and migrations
│   ├── flows/                 # Flow diagrams
│   ├── prompts/               # Development prompts
│   ├── infrastructure/        # AWS/Terraform config
│   ├── ai/                    # AI features
│   ├── checklists/            # Phase checklists
│   └── security/              # Security considerations
├── frontend/                  # Next.js application
│   ├── src/
│   │   ├── app/               # App Router
│   │   ├── components/        # React components
│   │   ├── hooks/             # Custom hooks
│   │   ├── lib/               # Utilities
│   │   ├── services/          # API services
│   │   ├── stores/            # Global state
│   │   └── types/             # TypeScript types
│   ├── public/                # Static assets
│   └── package.json
├── backend/                   # NestJS API
│   ├── src/
│   │   ├── modules/           # Feature modules
│   │   ├── common/            # Shared utilities
│   │   ├── config/            # Configuration
│   │   └── database/          # Migrations and seeds
│   ├── prisma/                # Prisma schema
│   └── package.json
├── docker-compose.yml         # Local development
└── README.md                  # This file
```

## 🎯 Development Roadmap

### Phase 1 - MVP (4-6 weeks)
- [x] Project setup
- [ ] Authentication (email/password + JWT)
- [ ] User and supermarket registration
- [ ] Product CRUD
- [ ] CSV upload
- [ ] Shopping lists
- [ ] Basic price comparison
- [ ] Product search
- [ ] Geolocation

### Phase 2 - Engagement (4-6 weeks)
- [ ] Social login (Google, Apple)
- [ ] Price alerts
- [ ] Price history
- [ ] Highlights/promotions system
- [ ] Subscription plans
- [ ] Basic recommendations
- [ ] List history

### Phase 3 - Scale (4-6 weeks)
- [ ] API for supermarket integration
- [ ] Advanced analytics
- [ ] Admin dashboard
- [ ] List optimization (split by supermarket)
- [ ] PWA with offline support
- [ ] ML-based recommendations

## 🏁 Quick Start

### Prerequisites
- Node.js 20+
- Docker and Docker Compose
- PostgreSQL (or use via Docker)
- Redis (or use via Docker)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/diogofonteles/qanto.git
cd qanto
```

2. **Setup with Docker (Recommended)**
```bash
docker-compose up -d
```

3. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001/api
- Swagger Docs: http://localhost:3001/api/docs

### Local Development

#### Backend
```bash
cd backend
npm install
cp .env.example .env
# Configure variables in .env
npm run prisma:migrate
npm run prisma:seed
npm run start:dev
```

#### Frontend
```bash
cd frontend
npm install
cp .env.local.example .env.local
# Configure variables in .env.local
npm run dev
```

## 📚 Documentation

- [Complete Documentation](./docs/OVERVIEW.md) - Requirements, architecture, and detailed guides
- [MVP Implementation Plan](./docs/MVP_IMPLEMENTATION.md) - Detailed guide for Phase 1
- [Database Schema](./docs/database/schema.sql) - Complete PostgreSQL model
- [API Documentation](http://localhost:3001/api/docs) - Swagger (when running)

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────┐
│              CLOUDFRONT CDN                      │
└────────────────┬────────────────────────────────┘
                 │
        ┌────────┴────────┐
        │                 │
        ▼                 ▼
┌──────────────┐  ┌──────────────┐
│   VERCEL     │  │ API GATEWAY  │
│  (Next.js)   │  │              │
└──────────────┘  └──────┬───────┘
                         │
                         ▼
                  ┌──────────────┐
                  │ AWS LAMBDA   │
                  │   (NestJS)   │
                  └──────┬───────┘
                         │
        ┌────────────────┼────────────────┐
        │                │                │
        ▼                ▼                ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│  PostgreSQL  │ │    Redis     │ │      S3      │
│   RDS        │ │ ElastiCache  │ │   Assets     │
└──────────────┘ └──────────────┘ └──────────────┘
```

## 🔒 Security

- ✅ JWT authentication with refresh tokens
- ✅ Bcrypt password hashing
- ✅ RBAC (Role-Based Access Control)
- ✅ Rate limiting
- ✅ CORS configured
- ✅ Security headers (HSTS, CSP, etc.)
- ✅ Input validation (Zod + class-validator)
- ✅ SQL injection protection (Prisma)
- ✅ XSS prevention

## 📊 Metrics and KPIs

### MVP Phase
- 100 signups/week
- 10 active supermarkets
- 60% registration completion rate
- < 500ms API response time (p95)

### 6 Months
- 1,000 signups/week
- 100 active supermarkets
- 75% registration completion rate
- < 200ms API response time (p95)

## 🧪 Testing

```bash
# Backend
cd backend
npm run test              # Unit tests
npm run test:cov          # Coverage
npm run test:e2e          # E2E tests

# Frontend
cd frontend
npm run test              # Unit tests
npm run test:e2e          # E2E tests (Playwright)
```

## 🚀 Deployment

### AWS (Recommended)
```bash
# Backend via AWS Lambda
npm run build
npm run deploy:prod

# Frontend via Vercel
vercel --prod
```

### Docker
```bash
docker-compose -f docker-compose.prod.yml up -d
```

## 🤝 Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## 📝 Code Conventions

- **Commits**: [Conventional Commits](https://www.conventionalcommits.org/)
- **Branches**: GitFlow
- **Code**: ESLint + Prettier
- **TypeScript**: Strict mode
- **Tests**: Minimum 60% coverage

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Architecture and Development**: Claude (Anthropic AI)
- **Product Owner**: [Your Name]

## 📞 Support

- 📧 Email: contact@qanto.com
- 📱 Issues: [GitHub Issues](https://github.com/diogofonteles/qanto/issues)
- 📖 Docs: [Complete Documentation](./docs/OVERVIEW.md)

---

**Built with ❤️ using Next.js, NestJS and AWS**

*Version: 0.1.0 (MVP in development)*
