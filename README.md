# Fake Bank Application

A fullstack banking application built with NestJS, Angular 18, GraphQL, and MongoDB. Features include user authentication, transaction management (deposits and withdrawals), transaction history with pagination and filtering, password reset functionality, and dark mode support.

## Tech Stack

### Backend
- **NestJS** - Progressive Node.js framework
- **Apollo GraphQL Server** - GraphQL API implementation
- **MongoDB** with **Mongoose** - Database and ODM
- **JWT** - Authentication and authorization
- **bcrypt** - Password hashing
- **Jest** - Unit testing

### Frontend
- **Angular 18** - Modern web framework
- **Angular Material v18** - UI component library
- **Apollo Client** - GraphQL client
- **RxJS** - Reactive programming
- **TypeScript** - Type-safe development

### DevOps
- **Docker** & **Docker Compose** - Containerization
- **MongoDB** - Database container
- **Nginx** - Frontend web server

## Features

### Authentication
- ✅ User registration with email and password
- ✅ User login with JWT token
- ✅ Session persistence (localStorage)
- ✅ Password hashing with bcrypt
- ✅ Protected routes with guards
- ✅ Forgot password functionality
- ✅ Password reset with token validation

### Transactions
- ✅ View current balance
- ✅ Deposit money into account
- ✅ Withdraw money from account
- ✅ Balance validation (prevent overdraft)
- ✅ Transaction history with pagination
- ✅ Filter transactions by type (Deposit/Withdrawal)
- ✅ Transactions sorted by date (most recent first)

### Bonus Features
- ✅ **Docker containerization** - Complete Docker setup with docker-compose
- ✅ **Pagination** - Server-side pagination for transactions
- ✅ **Filters** - Filter transactions by type
- ✅ **Forgot Password** - Complete password reset flow
- ✅ **Dark Mode** - Toggle between light and dark themes
- ✅ **Responsive Design** - Mobile-friendly interface
- ✅ **Unit Tests** - Backend service and resolver tests

## Project Structure

```
fake-bank-application/
├── backend/                 # NestJS backend
│   ├── src/
│   │   ├── auth/           # Authentication module
│   │   │   ├── dto/        # Data transfer objects
│   │   │   ├── strategies/ # JWT strategy
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.resolver.ts
│   │   │   └── auth.module.ts
│   │   ├── users/          # Users module
│   │   │   ├── user.schema.ts
│   │   │   ├── users.service.ts
│   │   │   └── users.module.ts
│   │   ├── transactions/   # Transactions module
│   │   │   ├── dto/
│   │   │   ├── transaction.schema.ts
│   │   │   ├── transactions.service.ts
│   │   │   ├── transactions.resolver.ts
│   │   │   └── transactions.module.ts
│   │   ├── common/         # Shared utilities
│   │   │   ├── guards/     # Auth guards
│   │   │   ├── decorators/ # Custom decorators
│   │   │   └── filters/    # Exception filters
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── test/               # E2E tests
│   ├── Dockerfile
│   └── package.json
│
├── frontend/               # Angular frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/       # Core services and guards
│   │   │   │   ├── services/
│   │   │   │   │   ├── auth.service.ts
│   │   │   │   │   ├── transaction.service.ts
│   │   │   │   │   └── theme.service.ts
│   │   │   │   └── guards/
│   │   │   │       └── auth.guard.ts
│   │   │   ├── features/   # Feature modules
│   │   │   │   ├── auth/
│   │   │   │   │   ├── login/
│   │   │   │   │   ├── register/
│   │   │   │   │   └── forgot-password/
│   │   │   │   └── dashboard/
│   │   │   ├── shared/     # Shared components and models
│   │   │   │   └── models/
│   │   │   ├── app.component.ts
│   │   │   ├── app.routes.ts
│   │   │   ├── app.config.ts
│   │   │   └── graphql.module.ts
│   │   ├── environments/
│   │   ├── index.html
│   │   └── styles.scss
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
│
├── docker-compose.yml
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 20+
- npm or yarn
- Docker and Docker Compose (for containerized deployment)
- MongoDB (if running locally without Docker)

### Installation

#### Option 1: Docker (Recommended)

1. Clone the repository:
```bash
git clone <repository-url>
cd fake-bank-application
```

2. Start all services with Docker Compose:
```bash
docker-compose up -d
```

3. Access the application:
- Frontend: http://localhost:4200
- Backend GraphQL Playground: http://localhost:3000/graphql
- MongoDB: localhost:27017

4. Stop the services:
```bash
docker-compose down
```

#### Option 2: Local Development

1. Clone the repository:
```bash
git clone <repository-url>
cd fake-bank-application
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Create backend `.env` file:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
MONGODB_URI=mongodb://localhost:27017/fake-bank
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRATION=7d
PORT=3000
NODE_ENV=development
```

4. Start MongoDB (if not using Docker):
```bash
mongod
```

5. Start the backend:
```bash
npm run start:dev
```

6. In a new terminal, install frontend dependencies:
```bash
cd frontend
npm install
```

7. Start the frontend:
```bash
npm start
```

8. Access the application:
- Frontend: http://localhost:4200
- Backend GraphQL Playground: http://localhost:3000/graphql

## Testing

### Backend Tests

Run unit tests:
```bash
cd backend
npm test
```

Run tests with coverage:
```bash
npm run test:cov
```

Run e2e tests:
```bash
npm run test:e2e
```

### Frontend Tests

Run unit tests:
```bash
cd frontend
npm test
```

## API Documentation

### GraphQL Schema

The GraphQL API is self-documenting. Access the GraphQL Playground at `http://localhost:3000/graphql` to explore:
- Available queries and mutations
- Schema documentation
- Interactive query builder

### Key Mutations

**Register:**
```graphql
mutation Register($input: RegisterInput!) {
  register(input: $input) {
    accessToken
    user {
      _id
      email
      balance
    }
  }
}
```

**Login:**
```graphql
mutation Login($input: LoginInput!) {
  login(input: $input) {
    accessToken
    user {
      _id
      email
      balance
    }
  }
}
```

**Create Transaction:**
```graphql
mutation CreateTransaction($input: CreateTransactionInput!) {
  createTransaction(input: $input) {
    _id
    type
    amount
    balanceAfter
    createdAt
  }
}
```

### Key Queries

**Get Current User:**
```graphql
query Me {
  me {
    _id
    email
    balance
  }
}
```

**Get Transactions:**
```graphql
query GetTransactions($filter: TransactionsFilterInput) {
  getTransactions(filter: $filter) {
    transactions {
      _id
      type
      amount
      balanceAfter
      createdAt
    }
    pagination {
      total
      page
      limit
      totalPages
      hasNextPage
      hasPreviousPage
    }
  }
}
```

## User Flow

1. **Registration/Login**
   - User registers with email and password
   - Password is hashed before storage
   - JWT token is returned and stored in localStorage
   - User is redirected to dashboard

2. **Dashboard**
   - View current balance (starts at $0.00)
   - Make deposits or withdrawals
   - View transaction history with pagination
   - Filter transactions by type
   - Toggle dark mode
   - Logout

3. **Transactions**
   - Select transaction type (Deposit/Withdrawal)
   - Enter amount
   - Submit transaction
   - Balance is updated immediately
   - Transaction appears in history

4. **Password Reset**
   - Click "Forgot Password" on login page
   - Enter email address
   - Receive reset token (in production, would be sent via email)
   - Use token to reset password
   - Login with new password

## Security Features

- ✅ Password hashing with bcrypt (10 rounds)
- ✅ JWT token-based authentication
- ✅ Route guards on frontend and backend
- ✅ CORS configuration
- ✅ Input validation with class-validator
- ✅ GraphQL request authentication
- ✅ Secure password reset flow

## Environment Variables

### Backend
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT signing
- `JWT_EXPIRATION` - JWT token expiration time
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)
- `FRONTEND_URL` - Frontend URL for CORS

### Frontend
- `apiUrl` - Backend GraphQL endpoint (configured in environment.ts)

## Performance Optimizations

- Lazy loading of feature modules
- Server-side pagination for transactions
- MongoDB indexes on frequently queried fields
- Angular standalone components for better tree-shaking
- Nginx caching for static assets
- Gzip compression enabled
- Multi-stage Docker builds for smaller images

## Deployment

### Docker Deployment

The application is containerized and ready for deployment to any cloud provider supporting Docker:

**AWS:**
- Deploy using ECS with Fargate
- Use MongoDB Atlas for database
- Configure Application Load Balancer

**Google Cloud:**
- Deploy using Cloud Run
- Use MongoDB Atlas for database
- Configure Cloud Load Balancing

**Azure:**
- Deploy using Azure App Services
- Use Azure CosmosDB (MongoDB API)
- Configure Azure Front Door

### Manual Deployment

1. Build backend:
```bash
cd backend
npm run build
```

2. Build frontend:
```bash
cd frontend
npm run build
```

3. Deploy built files to your hosting provider

## License

MIT

## Support

For issues and questions, please open an issue in the repository.
