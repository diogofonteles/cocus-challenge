# 📋 Qanto - Plano de Implementação Fase 1 (MVP)

## Visão Geral

**Duração**: 4-6 semanas
**Objetivo**: Lançar MVP funcional com features core
**Critério de Sucesso**: Sistema permite cadastro, criação de listas e comparação básica de preços

---

## Sprint 1 (Semanas 1-2): Fundação

### Objetivos
- Estrutura do projeto configurada
- Banco de dados modelado e migrado
- Autenticação básica funcionando
- UI base implementada

### Tarefas Backend (10 dias)
1. **Setup NestJS + Prisma** (1 dia)
2. **Modelagem do Banco** (2 dias)
3. **Módulo de Autenticação** (3 dias)
4. **Integração ViaCEP** (1 dia)
5. **Validação CNPJ** (0.5 dia)

### Tarefas Frontend (7 dias)
1. **Setup Next.js 14** (1 dia)
2. **Páginas de Autenticação** (3 dias)
3. **UI Base e Layout** (2 dias)

### DevOps (1.5 dias)
1. **Docker Compose** (1 dia)
2. **CI Pipeline** (0.5 dia)

---

## Sprint 2 (Semanas 3-4): Core Features

### Objetivos
- CRUD de produtos
- Upload CSV
- Busca de produtos
- Listas de compras

### Tarefas Backend (9 dias)
1. **Módulo de Produtos** (3 dias)
2. **Upload CSV** (3 dias)
3. **Módulo de Listas** (2 dias)
4. **Geolocalização** (1 dia)

### Tarefas Frontend (10 dias)
1. **Área do Supermercado - Produtos** (3 dias)
2. **Interface Upload CSV** (2 dias)
3. **Busca de Produtos** (2 dias)
4. **Listas de Compras UI** (3 dias)

---

## Sprint 3 (Semanas 5-6): Comparação e Deploy

### Objetivos
- Comparação de preços funcionando
- Home page
- Dashboards
- Deploy em produção

### Tarefas Backend (3 dias)
1. **Módulo de Comparação** (3 dias)

### Tarefas Frontend (9 dias)
1. **Seleção de Supermercados** (2 dias)
2. **Resultados da Comparação** (2 dias)
3. **Home Page** (2 dias)
4. **Dashboards** (2 dias)
5. **Perfil e Configurações** (1 dia)

### Deploy e QA (6 dias)
1. **Preparação para Deploy** (2 dias)
2. **Testes E2E** (2 dias)
3. **Bug Fixes e Polish** (2 dias)

---

## Estrutura de Arquivos

### Frontend (Next.js)
```
src/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   └── register-supermarket/page.tsx
│   ├── (consumer)/
│   │   ├── dashboard/page.tsx
│   │   ├── lists/
│   │   └── profile/
│   ├── (supermarket)/
│   │   ├── dashboard/page.tsx
│   │   ├── products/
│   │   └── analytics/
│   └── api/
├── components/
│   ├── ui/              # shadcn components
│   ├── features/        # Feature components
│   └── layouts/         # Layout components
├── hooks/
├── lib/
├── services/
├── stores/
└── types/
```

### Backend (NestJS)
```
src/
├── modules/
│   ├── auth/
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── auth.module.ts
│   │   ├── strategies/
│   │   └── dto/
│   ├── users/
│   ├── supermarkets/
│   ├── products/
│   ├── lists/
│   └── comparisons/
├── common/
│   ├── decorators/
│   ├── guards/
│   ├── filters/
│   └── pipes/
├── config/
└── database/
    ├── migrations/
    └── seeds/
```

---

## Endpoints Principais

### Autenticação
```
POST   /api/v1/auth/register
POST   /api/v1/auth/login
POST   /api/v1/auth/refresh
GET    /api/v1/auth/me
```

### Produtos
```
POST   /api/v1/products
GET    /api/v1/products
GET    /api/v1/products/:id
PUT    /api/v1/products/:id
DELETE /api/v1/products/:id
GET    /api/v1/products/search
```

### Upload CSV
```
POST   /api/v1/products/import/presigned-url
POST   /api/v1/products/import/process
GET    /api/v1/products/import/:id/status
```

### Listas
```
POST   /api/v1/lists
GET    /api/v1/lists
GET    /api/v1/lists/:id
POST   /api/v1/lists/:id/items
DELETE /api/v1/lists/:id/items/:itemId
```

### Comparações
```
POST   /api/v1/comparisons
GET    /api/v1/comparisons/:id
```

---

## Checklist de Implementação

### Sprint 1
- [ ] Setup NestJS + Prisma
- [ ] Modelagem do banco de dados
- [ ] Migrations criadas
- [ ] Seeds implementados
- [ ] Módulo de autenticação
- [ ] Integração ViaCEP
- [ ] Validação de CNPJ
- [ ] Setup Next.js 14
- [ ] Páginas de autenticação
- [ ] Layout base
- [ ] Docker Compose
- [ ] CI básico

### Sprint 2
- [ ] CRUD de produtos
- [ ] Upload para S3
- [ ] Processamento de CSV
- [ ] Busca de produtos
- [ ] CRUD de listas
- [ ] Geolocalização
- [ ] Interface de produtos
- [ ] Interface de listas

### Sprint 3
- [ ] Serviço de comparação
- [ ] Interface de comparação
- [ ] Home page
- [ ] Dashboards
- [ ] Testes E2E
- [ ] Deploy em produção

---

## Variáveis de Ambiente

### Backend (.env)
```env
DATABASE_URL=postgresql://user:pass@localhost:5432/qanto
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-super-secret-key
AWS_REGION=sa-east-1
AWS_ACCESS_KEY_ID=your-key
AWS_SECRET_ACCESS_KEY=your-secret
S3_BUCKET=qanto-assets
PORT=3001
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api/v1
```

---

## Próximos Passos

1. ✅ Setup do repositório
2. [ ] Implementar Sprint 1
3. [ ] Implementar Sprint 2
4. [ ] Implementar Sprint 3
5. [ ] Deploy MVP
6. [ ] Coletar feedback
7. [ ] Planejar Fase 2

---

**Última atualização**: Janeiro 2026
**Versão**: 1.0
