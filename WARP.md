# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a TypeScript/Node.js web application template built with Express.js, Edge templating, Drizzle ORM, and MySQL. It's designed as a full-stack MVC application with user management capabilities and follows modern development practices with strict TypeScript configuration.

## Development Commands

### Environment Setup

```bash
# Copy and configure environment variables
cp .env.example .env
# Edit .env file with your database credentials

# Install dependencies
npm install
```

### Development

```bash
# Start development server with hot reload and environment file loading
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

### Database Operations

```bash
# Generate database migrations from schema changes
npm run db:generate

# Push schema changes to database (development)
npm run db:push

# Run migrations
npm run db:migrate

# Pull existing database structure
npm run db:pull

# Open Drizzle Studio for database management
npm run db:studio
```

### Code Quality

```bash
# Lint code
npm run lint

# Format code with Prettier
npm run format

# Type checking without compilation
npm run typecheck

# Run lint-staged (pre-commit hook)
npm run lint-staged
```

## Architecture

### Project Structure

- **`src/app.ts`** - Express application setup and middleware configuration
- **`src/index.ts`** - Application entry point and server startup
- **`src/config/`** - Configuration modules (environment validation, Edge.js setup)
- **`src/controllers/`** - Request handlers following MVC pattern
- **`src/routes/`** - Express route definitions
- **`src/db/`** - Database schema and connection setup using Drizzle ORM
- **`src/utils/`** - Utility functions and Zod validation schemas
- **`src/types/`** - TypeScript type declarations and module augmentations
- **`src/views/`** - Edge.js templates (layouts, pages, components, partials)
- **`src/public/`** - Static assets (CSS, JS, images)

### Key Technologies

- **Express.js** - Web framework with session management
- **Edge.js** - Server-side templating engine
- **Drizzle ORM** - Type-safe database toolkit with MySQL
- **Zod** - Runtime type validation and schema generation
- **TypeScript** - Strict configuration with modern ESNext target
- **dotenv** - Environment variable management (note: uses dotenvx per user rule)

### Database Architecture

- Uses **Drizzle ORM** with MySQL2 driver
- Schema defined in `src/db/schema.ts` using Drizzle's MySQL core
- Type-safe queries with automatic TypeScript inference
- Migration system with `drizzle-kit` for schema changes
- Zod schemas auto-generated from Drizzle schemas for validation

### Request/Response Flow

1. Routes defined in `src/routes/` map to controller methods
2. Controllers in `src/controllers/` handle business logic
3. Validation using Zod schemas from `src/utils/schemas.ts`
4. Database operations through Drizzle ORM
5. Edge.js templates render HTML responses with error handling and flash messages
6. Session-based state management for form errors and success messages

### Environment Configuration

Environment variables are validated at startup using Zod in `src/config/env.ts`:

- **NODE_ENV** - Application environment
- **PORT** - Server port
- **SESSION_SECRET** - Express session encryption key (minimum 32 characters)
- **DB_HOST, DB_USER, DB_PASSWORD, DB_NAME** - MySQL connection details

### Development Workflow

- **Husky** pre-commit hooks run `lint-staged`
- **lint-staged** runs Prettier formatting and ESLint fixes on staged files
- **TypeScript** compilation with strict settings and ESNext modules
- **tsx** for development with hot reload and automatic environment loading
- **AdonisJS ESLint config** for consistent code style

## Important Notes

- Uses ESNext modules with `.js` imports for TypeScript files
- Edge.js templates located in `src/views/` with caching in production
- Session management with flash messages for user feedback
- Type augmentation for Express Request/Response objects
- Database migrations stored in `./drizzle/` directory
- Static assets served from `src/public/`
