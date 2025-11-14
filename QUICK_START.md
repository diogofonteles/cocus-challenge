# Quick Start Guide - Fake Bank Application

## Início Rápido com Docker (Recomendado)

### 1. Pré-requisitos
- Docker instalado
- Docker Compose instalado

### 2. Iniciar a Aplicação

```bash
# Clonar o repositório
git clone <repository-url>
cd fake-bank-application

# Iniciar todos os serviços
docker-compose up -d

# Ver logs
docker-compose logs -f
```

### 3. Acessar a Aplicação

- **Frontend**: http://localhost:4200
- **Backend GraphQL Playground**: http://localhost:3000/graphql
- **MongoDB**: localhost:27017

### 4. Testar a Aplicação

1. Abra http://localhost:4200
2. Clique em "Register here" para criar uma conta
3. Preencha o formulário com email e senha (mínimo 6 caracteres)
4. Você será redirecionado para o dashboard
5. Teste as funcionalidades:
   - Ver saldo (começa em $0.00)
   - Fazer um depósito
   - Fazer um saque
   - Ver histórico de transações
   - Filtrar transações por tipo
   - Alternar entre modo claro/escuro

### 5. Parar a Aplicação

```bash
docker-compose down
```

---

## Desenvolvimento Local (Sem Docker)

### 1. Pré-requisitos
- Node.js 20+
- MongoDB instalado e rodando
- npm ou yarn

### 2. Instalar Dependências

```bash
# Backend
cd backend
npm install

# Frontend (em outro terminal)
cd frontend
npm install
```

### 3. Configurar Variáveis de Ambiente

O arquivo `.env` já está configurado no backend. Verifique se está correto:

```env
MONGODB_URI=mongodb://localhost:27017/fake-bank
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRATION=7d
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:4200
```

### 4. Iniciar MongoDB

```bash
# Opção 1: Se instalado localmente
mongod

# Opção 2: Usar Docker apenas para MongoDB
docker run -d -p 27017:27017 --name mongodb mongo:7
```

### 5. Iniciar Backend

```bash
cd backend
npm run start:dev
```

O backend estará disponível em:
- API: http://localhost:3000
- GraphQL Playground: http://localhost:3000/graphql

### 6. Iniciar Frontend

```bash
cd frontend
npm start
```

O frontend estará disponível em http://localhost:4200

---

## Testando a API GraphQL

### Playground GraphQL (http://localhost:3000/graphql)

**1. Registrar um usuário:**

```graphql
mutation {
  register(input: {
    email: "user@example.com"
    password: "password123"
  }) {
    accessToken
    user {
      _id
      email
      balance
    }
  }
}
```

**2. Fazer Login:**

```graphql
mutation {
  login(input: {
    email: "user@example.com"
    password: "password123"
  }) {
    accessToken
    user {
      _id
      email
      balance
    }
  }
}
```

**3. Obter usuário atual (requer autenticação):**

Primeiro, adicione o token JWT no header:
```json
{
  "Authorization": "Bearer SEU_TOKEN_AQUI"
}
```

Depois execute:
```graphql
query {
  me {
    _id
    email
    balance
  }
}
```

**4. Criar uma transação (depósito):**

```graphql
mutation {
  createTransaction(input: {
    type: DEPOSIT
    amount: 100.50
  }) {
    _id
    type
    amount
    balanceAfter
    createdAt
  }
}
```

**5. Criar uma transação (saque):**

```graphql
mutation {
  createTransaction(input: {
    type: WITHDRAWAL
    amount: 50.25
  }) {
    _id
    type
    amount
    balanceAfter
    createdAt
  }
}
```

**6. Listar transações com paginação:**

```graphql
query {
  getTransactions(filter: {
    page: 1
    limit: 10
  }) {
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

**7. Filtrar transações por tipo:**

```graphql
query {
  getTransactions(filter: {
    type: DEPOSIT
    page: 1
    limit: 10
  }) {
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
    }
  }
}
```

**8. Obter saldo:**

```graphql
query {
  getBalance
}
```

---

## Executar Testes

### Backend

```bash
cd backend

# Testes unitários
npm test

# Testes com coverage
npm run test:cov

# Testes e2e
npm run test:e2e
```

### Frontend

```bash
cd frontend

# Testes unitários
npm test
```

---

## Funcionalidades Implementadas

### ✅ Autenticação
- Registro de usuário
- Login com JWT
- Logout
- Proteção de rotas
- Forgot password
- Reset password

### ✅ Transações
- Visualizar saldo
- Fazer depósitos
- Fazer saques
- Validação de saldo (não permite saque maior que o saldo)
- Histórico de transações

### ✅ Features Bonus
- **Paginação**: Paginação server-side para transações
- **Filtros**: Filtrar por tipo de transação (Depósito/Saque)
- **Forgot Password**: Funcionalidade completa de reset de senha
- **Dark Mode**: Toggle entre tema claro e escuro
- **Docker**: Containerização completa com docker-compose
- **Testes**: Testes unitários para backend
- **Responsive**: Design responsivo para mobile

---

## Troubleshooting

### Erro: "Cannot connect to MongoDB"
- Verifique se o MongoDB está rodando
- Verifique a connection string no `.env`
- Se usando Docker, certifique-se que o container MongoDB está rodando

### Erro: "Port 3000 already in use"
- Verifique se não há outro processo usando a porta 3000
- Mude a porta no `.env` do backend

### Erro: "Port 4200 already in use"
- Verifique se não há outro processo usando a porta 4200
- Pare outros servidores Angular rodando

### Frontend não se conecta ao backend
- Verifique se o backend está rodando
- Verifique se a URL no `graphql.module.ts` está correta
- Verifique as configurações de CORS no backend

---

## Estrutura de Dados

### User
```typescript
{
  _id: string
  email: string
  password: string (hashed)
  balance: number
  resetPasswordToken?: string
  resetPasswordExpires?: Date
  createdAt: Date
  updatedAt: Date
}
```

### Transaction
```typescript
{
  _id: string
  userId: string
  type: 'DEPOSIT' | 'WITHDRAWAL'
  amount: number
  balanceAfter: number
  createdAt: Date
  updatedAt: Date
}
```

---

## Próximos Passos

1. Explore a aplicação web em http://localhost:4200
2. Teste a API GraphQL em http://localhost:3000/graphql
3. Execute os testes unitários
4. Experimente fazer deploy em um cloud provider (AWS, GCP, Azure)

---

## Suporte

Para questões ou problemas, abra uma issue no repositório.
