# Qanto Frontend

Frontend for Qanto built with Next.js 14, Tailwind CSS and shadcn/ui.

## Setup

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

## Access

http://localhost:3000

## Structure

```
src/
├── app/              # App Router (Next.js 14)
│   ├── (auth)/      # Auth routes
│   ├── (consumer)/  # Consumer area
│   ├── (supermarket)/ # Supermarket area
│   └── api/         # API Routes
├── components/      # React components
│   ├── ui/         # shadcn components
│   ├── features/   # Feature components
│   └── layouts/    # Layouts
├── hooks/          # Custom hooks
├── lib/            # Utilities
├── services/       # API services
├── stores/         # Global state (Zustand)
└── types/          # TypeScript types
```

## Technologies

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Zustand
- React Query
- Zod

## In development...

This project is in early implementation phase.
