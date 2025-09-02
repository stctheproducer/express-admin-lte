# Express AdminLTE Template

A modern TypeScript/Node.js web application template built with Express.js, Edge templating, Drizzle ORM, and MySQL. This template provides a solid foundation for building full-stack MVC applications with user management capabilities and follows modern development practices.

## ✨ Features

- **TypeScript** - Strict type safety with modern ES modules
- **Express.js** - Fast, unopinionated web framework
- **Edge.js** - Powerful server-side templating engine
- **Drizzle ORM** - Type-safe database toolkit with MySQL
- **Zod** - Runtime type validation and schema generation
- **Session Management** - Built-in flash messages and form validation
- **Modern Tooling** - ESLint, Prettier, Husky pre-commit hooks
- **Hot Reload** - Development server with automatic restarts

## 🚀 Quick Start

### Prerequisites

- Node.js (v20 or higher)
- MySQL database
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/stctheproducer/express-admin-lte.git
   cd express-admin-lte
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` file with your database credentials:

   ```env
   NODE_ENV=development
   PORT=3400
   SESSION_SECRET=your_32_character_secret_key_here
   DB_HOST=127.0.0.1
   DB_USER=root
   DB_PASSWORD=password
   DB_NAME=modern_dashboard
   ```

4. **Set up database**

   ```bash
   # Generate and run initial migrations
   npm run db:generate
   npm run db:push
   ```

5. **Start development server**

   ```bash
   npm run dev
   ```

Visit `http://localhost:3400` to see your application running!

## 📚 Documentation

### Core Technologies

- **[Express.js](https://expressjs.com/)** - Web framework
  - [Getting Started](https://expressjs.com/en/starter/installing.html)
  - [API Reference](https://expressjs.com/en/4x/api.html)
  - [Guide](https://expressjs.com/en/guide/routing.html)

- **[Edge.js](https://edgejs.dev/)** - Server-side templating
  - [Documentation](https://edgejs.dev/docs/introduction)
  - [Template Syntax](https://edgejs.dev/docs/template-syntax)
  - [Components](https://edgejs.dev/docs/components/introduction)

- **[Drizzle ORM](https://orm.drizzle.team/)** - Type-safe database toolkit
  - [Getting Started](https://orm.drizzle.team/docs/get-started-mysql2)
  - [Schema Definition](https://orm.drizzle.team/docs/sql-schema-declaration)
  - [Queries](https://orm.drizzle.team/docs/rqb)
  - [Migrations](https://orm.drizzle.team/docs/migrations)

- **[Zod](https://zod.dev/)** - TypeScript schema validation
  - [Documentation](https://zod.dev/)
  - [API Reference](https://zod.dev/?id=api-reference)
  - [Error Handling](https://zod.dev/?id=error-handling)

### Development Tools

#### Code Quality & Type Safety

- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
  - [Handbook](https://www.typescriptlang.org/docs/)
  - [Configuration Reference](https://www.typescriptlang.org/tsconfig)
- **[ESLint](https://eslint.org/)** - Code linting with AdonisJS config
  - [Configuration Guide](https://eslint.org/docs/latest/use/configure/)
  - [Rules Reference](https://eslint.org/docs/latest/rules/)
- **[Prettier](https://prettier.io/)** - Code formatting
  - [Configuration](https://prettier.io/docs/en/configuration.html)
  - [Options](https://prettier.io/docs/en/options.html)
- **[Husky](https://typicode.github.io/husky/)** - Git hooks
  - [Getting Started](https://typicode.github.io/husky/get-started.html)

#### Database Tools

- **[DBngin](https://dbngin.com/)** - Database management made easy
  - Simple GUI for starting/stopping MySQL, PostgreSQL, and Redis servers
  - Perfect for local development without complex setup
  - [Download](https://dbngin.com/) - Free macOS database management tool
  - Alternative to XAMPP/MAMP for database servers

- **[Drizzle Studio](https://orm.drizzle.team/drizzle-studio/overview)** - Database browser
  - Built-in database GUI accessible via `npm run db:studio`
  - Visual schema explorer and data browser
  - Query builder interface

#### Development Environment Management

- **[Mise](https://mise.jdx.dev/)** - Development environment manager
  - [Getting Started](https://mise.jdx.dev/getting-started.html)
  - [Node.js Plugin](https://mise.jdx.dev/lang/node.html)
  - Manages Node.js versions and environment variables
  - Replaces nvm, rbenv, pyenv, and more with a single tool
  - Example `.mise.toml` configuration:

    ```toml
    [tools]
    node = "20"
    
    [env]
    NODE_ENV = "development"
    ```

#### Runtime & Build Tools

- **[tsx](https://github.com/esbuild-kit/tsx)** - TypeScript execution
  - Fast TypeScript execution for development
  - Hot reload capabilities
- **[dotenv](https://github.com/motdotla/dotenv)** - Environment variables
  - Note: This project uses dotenvx for enhanced environment management

## 🛠 Development Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Lint code with ESLint |
| `npm run format` | Format code with Prettier |
| `npm run typecheck` | Type checking without compilation |

### Database Scripts

| Command | Description |
|---------|-------------|
| `npm run db:generate` | Generate migrations from schema changes |
| `npm run db:push` | Push schema changes to database (development) |
| `npm run db:migrate` | Run pending migrations |
| `npm run db:pull` | Pull existing database structure |
| `npm run db:studio` | Open Drizzle Studio for database management |

## 🏗 Project Structure

```plaintext
src/
├── app.ts              # Express app configuration
├── index.ts            # Application entry point
├── config/
│   ├── env.ts          # Environment validation with Zod
│   └── edge.ts         # Edge.js templating setup
├── controllers/
│   └── user_controller.ts  # User CRUD operations
├── db/
│   ├── index.ts        # Database connection
│   └── schema.ts       # Drizzle schema definitions
├── routes/
│   └── user_routes.ts  # Express route definitions
├── types/
│   └── express.d.ts    # TypeScript type extensions
├── utils/
│   └── schemas.ts      # Zod validation schemas
├── views/
│   ├── layouts/        # Page layouts
│   ├── pages/          # Page templates
│   ├── components/     # Reusable components
│   └── partials/       # Template partials
└── public/             # Static assets
```

## 🔧 Architecture

This template follows the **Model-View-Controller (MVC)** pattern:

- **Models**: Database schema and queries via Drizzle ORM
- **Views**: Server-side templates using Edge.js
- **Controllers**: Business logic and request handling

### Key Features

- **Type Safety**: Full TypeScript integration with strict configuration
- **Database Integration**: Drizzle ORM provides type-safe database operations
- **Validation**: Zod schemas auto-generated from database schema
- **Session Management**: Express sessions with flash messages for user feedback
- **Modern Development**: ES modules, hot reload, and automated code quality

### Request Flow

1. Routes map URLs to controller methods
2. Controllers validate input using Zod schemas
3. Database operations through Drizzle ORM
4. Templates render responses with Edge.js
5. Session-based error handling and flash messages

## 🌍 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NODE_ENV` | Application environment (development/production) | ✅ |
| `PORT` | Server port | ✅ |
| `SESSION_SECRET` | Express session secret (min 32 chars) | ✅ |
| `DB_HOST` | MySQL host | ✅ |
| `DB_USER` | MySQL username | ✅ |
| `DB_PASSWORD` | MySQL password | ❌ |
| `DB_NAME` | MySQL database name | ✅ |

## 🗄️ Database Setup

### Option 1: Using DBngin (Recommended for macOS)

1. **Install DBngin**
   - Download from [dbngin.com](https://dbngin.com/)
   - Simple drag-and-drop installation

2. **Start MySQL**
   - Open DBngin
   - Click the play button next to MySQL
   - Default credentials: `root` with no password

3. **Create database**

   ```sql
   CREATE DATABASE modern_dashboard;
   ```

### Option 2: Manual MySQL Installation

Follow the standard MySQL installation for your operating system and create the required database.

## 🚀 Deployment

1. **Build the application**

   ```bash
   npm run build
   ```

2. **Set production environment variables**

   ```bash
   export NODE_ENV=production
   export SESSION_SECRET="your-secure-32-character-secret"
   # Set other required environment variables
   ```

3. **Run migrations**

   ```bash
   npm run db:migrate
   ```

4. **Start production server**

   ```bash
   npm start
   ```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Run tests and ensure code quality: `npm run lint && npm run typecheck`
5. Commit changes: `git commit -m 'Add feature'`
6. Push to branch: `git push origin feature-name`
7. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Useful Links

### Framework Documentation

- [Express.js Best Practices](https://expressjs.com/en/advanced/best-practice-security.html)
- [Drizzle ORM Examples](https://github.com/drizzle-team/drizzle-orm/tree/main/examples)
- [Edge.js Cookbook](https://edgejs.dev/docs/cookbooks/form-builder)
- [Zod Error Handling](https://zod.dev/?id=error-handling)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### Development Tools

- [DBngin Documentation](https://dbngin.com/) - Database server management
- [Mise Documentation](https://mise.jdx.dev/) - Development environment management
- [Drizzle Studio](https://orm.drizzle.team/drizzle-studio/overview) - Database GUI

### Community & Resources

- [AdonisJS ESLint Config](https://github.com/adonisjs/eslint-config) - Used for linting rules
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/)

---

Built with ❤️ using modern web technologies
