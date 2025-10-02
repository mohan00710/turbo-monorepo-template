# Gaian Services Monorepo

A TypeScript monorepo for multiple Fastify microservices with shared code and consistent development practices.

## 📁 Project Structure

```
gaian-services-monorepo/
├── apps/                      # Microservices
│   └── service-a/            # Example Fastify service
├── packages/                  # Shared code
│   ├── shared-types/         # Common TypeScript types
│   └── database/             # Database connections (TypeORM + PostgreSQL)
├── turbo.json                # Turborepo configuration
├── pnpm-workspace.yaml       # PNPM workspace configuration
└── package.json              # Root package configuration
```

## 🚀 Getting Started

### Prerequisites

- **Node.js**: >= 18.0.0
- **pnpm**: >= 9.0.0

Install pnpm globally if you don't have it:

```bash
npm install -g pnpm
```

### Installation

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd gaian-services-monorepo
   ```

2. **Install dependencies:**

   ```bash
   pnpm install
   ```

3. **Build all packages:**
   ```bash
   pnpm build
   ```

## 🛠️ Development

### Run All Services in Development Mode

```bash
pnpm dev
```

### Run a Specific Service

```bash
# Run service-a only
pnpm dev:service-a

# Or using filter
pnpm --filter @my-monorepo/service-a dev
```

### Run a Specific Package

```bash
# Watch shared-types for changes
pnpm --filter @my-monorepo/shared-types dev
```

## 📦 Available Commands

### Build Commands

```bash
pnpm build              # Build all packages and services
pnpm build:service-a    # Build only service-a
```

### Code Quality

```bash
pnpm lint              # Lint all packages
pnpm lint:fix          # Lint and auto-fix issues
pnpm format            # Format all files with Prettier
pnpm format:check      # Check formatting without changing files
pnpm type-check        # Type check all packages
```

### Cleanup

```bash
pnpm clean             # Remove all dist folders and node_modules
```

## 🏗️ Adding a New Service

1. **Create service directory:**

   ```bash
   mkdir -p apps/my-new-service/src
   cd apps/my-new-service
   ```

2. **Create `package.json`:**

   ```json
   {
     "name": "@my-monorepo/my-new-service",
     "version": "1.0.0",
     "main": "./dist/index.js",
     "scripts": {
       "dev": "tsx watch src/index.ts",
       "build": "tsc",
       "start": "node dist/index.js",
       "type-check": "tsc --noEmit",
       "clean": "rm -rf dist",
       "lint": "eslint src --ext .ts"
     },
     "dependencies": {
       "fastify": "^4.26.0",
       "@my-monorepo/shared-types": "workspace:*"
     },
     "devDependencies": {
       "@types/node": "^20.11.0",
       "tsx": "^4.7.0"
     }
   }
   ```

3. **Create `tsconfig.json`:**

   ```json
   {
     "extends": "../../tsconfig.json",
     "compilerOptions": {
       "outDir": "./dist",
       "rootDir": "./src"
     },
     "include": ["src/**/*"],
     "references": [
       {
         "path": "../../packages/shared-types"
       }
     ]
   }
   ```

4. **Create your service in `src/index.ts`**

5. **Install dependencies:**

   ```bash
   cd ../..
   pnpm install
   ```

6. **Run your new service:**
   ```bash
   pnpm --filter @my-monorepo/my-new-service dev
   ```

## 📚 Adding a New Shared Package

1. **Create package directory:**

   ```bash
   mkdir -p packages/my-package/src
   cd packages/my-package
   ```

2. **Create `package.json`:**

   ```json
   {
     "name": "@my-monorepo/my-package",
     "version": "1.0.0",
     "main": "./dist/index.js",
     "types": "./dist/index.d.ts",
     "scripts": {
       "build": "tsc",
       "dev": "tsc --watch",
       "type-check": "tsc --noEmit",
       "clean": "rm -rf dist",
       "lint": "eslint src --ext .ts"
     }
   }
   ```

3. **Create `tsconfig.json`:**

   ```json
   {
     "extends": "../tsconfig.json",
     "compilerOptions": {
       "outDir": "./dist",
       "rootDir": "./src"
     },
     "include": ["src/**/*"]
   }
   ```

4. **Create your package code in `src/`**

5. **Use in services by adding to dependencies:**
   ```json
   "dependencies": {
     "@my-monorepo/my-package": "workspace:*"
   }
   ```

## 🔒 Code Quality & Git Hooks

This project uses automated code quality checks:

### Pre-commit Hook

Before each commit, the following automatically runs:

- **ESLint** - Checks and fixes code issues
- **Prettier** - Formats code consistently

### Commit Message Hook

Commit messages must follow the conventional format:

```
type: description

Examples:
✅ feat: add user authentication endpoint
✅ fix: resolve database connection timeout
✅ docs: update API documentation
✅ refactor: simplify error handling logic
✅ test: add unit tests for user service
✅ chore: update dependencies
```

**Available types:**

- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation changes
- `style` - Code formatting
- `refactor` - Code refactoring
- `test` - Adding tests
- `chore` - Maintenance tasks
- `perf` - Performance improvements
- `ci` - CI/CD changes

### Manual Quality Checks

```bash
# Run linting
pnpm lint

# Fix linting issues
pnpm lint:fix

# Format all code
pnpm format

# Check types
pnpm type-check
```

## 🌐 Services

### Service A

- **Port:** 3001
- **Health Check:** `http://localhost:3001/health`

Add more services here as you create them...

## 🔧 Troubleshooting

### Port Already in Use

If you get an error about a port being in use:

```bash
# Find and kill the process using the port (e.g., 3001)
lsof -ti:3001 | xargs kill -9
```

### TypeScript Errors After Adding Dependencies

```bash
# Rebuild all packages
pnpm build
```

### Stale node_modules

```bash
# Clean install
pnpm clean
pnpm install
```

### Pre-commit Hook Fails

If the pre-commit hook fails:

1. Fix the reported errors
2. Stage your changes: `git add .`
3. Try committing again

## 📝 Environment Variables

Create `.env` files in each service directory:

```bash
# Example: apps/service-a/.env
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
PORT=3001
NODE_ENV=development
```

**Note:** `.env` files are gitignored. Never commit secrets!

## 🚢 Deployment

(To be added based on your deployment strategy)

## 🤝 Contributing

1. Create a new branch: `git checkout -b feature/your-feature`
2. Make your changes
3. Ensure all checks pass: `pnpm lint && pnpm type-check && pnpm build`
4. Commit with conventional format: `git commit -m "feat: your feature"`
5. Push and create a pull request

Built with ❤️ using Turborepo, TypeScript, and Fastify
