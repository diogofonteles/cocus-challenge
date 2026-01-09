# Contributing to Qanto

Thank you for considering contributing to Qanto! 🎉

## How to Contribute

### 1. Fork the Repository

### 2. Clone your Fork
```bash
git clone https://github.com/your-username/qanto.git
cd qanto
```

### 3. Create a Branch
```bash
git checkout -b feature/my-feature
# or
git checkout -b fix/my-fix
```

### 4. Make your Changes

Follow our code standards:
- Use TypeScript
- Follow the configured ESLint
- Write tests for new features
- Document complex code

### 5. Commit your Changes

We use [Conventional Commits](https://www.conventionalcommits.org/):

```bash
git commit -m "feat: add barcode search"
git commit -m "fix: correct distance calculation"
git commit -m "docs: update README with deployment instructions"
```

**Commit types**:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting (doesn't affect code)
- `refactor`: Refactoring
- `test`: Tests
- `chore`: Build/config tasks

### 6. Push to your Fork
```bash
git push origin feature/my-feature
```

### 7. Open a Pull Request

Describe:
- What was changed
- Why it was changed
- How to test

## Code Standards

### TypeScript
- Use explicit types
- Avoid `any`
- Use interfaces for complex objects

### Naming
- **Variables/Functions**: camelCase
- **Classes/Interfaces**: PascalCase
- **Constants**: UPPER_CASE
- **Files**: kebab-case

### Component Structure (Frontend)
```tsx
// Imports
import { useState } from 'react';
import { Button } from '@/components/ui/button';

// Types
interface Props {
  title: string;
}

// Component
export function MyComponent({ title }: Props) {
  // Hooks
  const [state, setState] = useState();

  // Handlers
  const handleClick = () => {
    // ...
  };

  // Render
  return (
    <div>
      <h1>{title}</h1>
      <Button onClick={handleClick}>Click</Button>
    </div>
  );
}
```

### Service Structure (Backend)
```typescript
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MyService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.entity.findMany();
  }

  async findOne(id: string) {
    return this.prisma.entity.findUnique({
      where: { id },
    });
  }
}
```

## Testing

### Backend
```bash
npm run test           # Unit tests
npm run test:e2e       # E2E tests
npm run test:cov       # Coverage
```

### Frontend
```bash
npm run test           # Unit tests
npm run test:e2e       # E2E tests (Playwright)
```

### Minimum Coverage
- 60% for new features
- 80% for critical code (auth, payments)

## Documentation

- Document APIs in Swagger
- Add JSDoc for complex functions
- Update README when needed
- Keep CHANGELOG.md updated

## Code Review

Your PR will be reviewed considering:
- ✅ Functionality
- ✅ Tests
- ✅ Performance
- ✅ Security
- ✅ Documentation
- ✅ Consistency with existing code

## Questions?

- Open an [Issue](https://github.com/diogofonteles/qanto/issues)
- Contact: dev@qanto.com

## Code of Conduct

- Be respectful
- Accept constructive criticism
- Focus on what's best for the community
- Show empathy

---

**Thank you for contributing! 💚**
