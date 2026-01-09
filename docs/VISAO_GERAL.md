# 🛒 Qanto - Visão Geral do Projeto

## 1. Descrição

O **Qanto** é uma plataforma web responsiva para comparação de preços de produtos de supermercados. O sistema conecta supermercados que desejam divulgar seus produtos e preços com consumidores que buscam economizar em suas compras.

## 2. Proposta de Valor

### Para Supermercados
- ✅ Visibilidade para seus produtos e promoções
- ✅ Analytics sobre comportamento de consumidores
- ✅ Ferramenta de marketing baseada em dados
- ✅ Diferentes níveis de exposição conforme plano contratado

### Para Consumidores
- ✅ Comparação inteligente de preços
- ✅ Criação de listas de compras otimizadas
- ✅ Alertas de preços
- ✅ Histórico de variação de preços
- ✅ Recomendações personalizadas

## 3. Modelo de Negócio

### SUPERMERCADOS (B2B)
- **Plano Básico**: Cadastro de produtos + relatórios simples
- **Plano Profissional**: + Destaques + Analytics avançado
- **Plano Enterprise**: + API + Integração + Suporte dedicado

### CONSUMIDORES (B2C)
- **Gratuito**: Comparação entre 2 supermercados
- **Simples**: Comparação entre até 5 supermercados
- **Premium**: Comparação ilimitada + recursos exclusivos

### DADOS (B2B)
- Venda de insights e relatórios agregados para indústria

## 4. Stack Tecnológico

### Frontend
- Next.js 14+ (App Router) com TypeScript
- Tailwind CSS + shadcn/ui
- Zustand (estado) + React Query (cache)
- Leaflet ou Google Maps API

### Backend
- NestJS com TypeScript
- Prisma ORM
- PostgreSQL (dados) + Redis (cache)
- JWT para autenticação

### Infraestrutura
- AWS (serverless-first)
  - Lambda, RDS Serverless, ElastiCache
  - S3, CloudFront, EventBridge
- Docker para desenvolvimento
- GitHub Actions (CI/CD)

## 5. Roadmap de Desenvolvimento

### Fase 1 - MVP (4-6 semanas)
- Setup do projeto
- Autenticação
- CRUD de produtos
- Upload CSV
- Listas de compras
- Comparação básica

### Fase 2 - Engajamento (4-6 semanas)
- Login social
- Alertas de preço
- Histórico de preços
- Sistema de planos
- Recomendações

### Fase 3 - Escala (4-6 semanas)
- API para integração
- Analytics avançado
- Dashboard admin
- PWA
- ML para recomendações

## 6. Próximos Passos

Ver [MVP_IMPLEMENTATION.md](MVP_IMPLEMENTATION.md) para detalhes da implementação da Fase 1.
