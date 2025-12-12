# BMW Configurator

An interactive BMW website + vehicle configurator built with Nuxt 4 (Vue 3, TypeScript), featuring a PostgreSQL database accessed via Drizzle ORM. Server-side API routes power the configurator data (models, engines, colors, equipment, services, etc.).

This README documents the actual stack, scripts, environment variables, and project structure. Unknowns are marked as TODOs.

## TechStack

- Stack: Nuxt 4 + Vue 3 + TypeScript + Tailwind CSS
- Database: PostgreSQL with Drizzle ORM (`drizzle-kit` for migrations) -> DB export with data included in repository
- Server routes: Nuxt/Nitro under `server/api/*`
- Styling/UI: `@nuxt/ui`, `@nuxt/icon`
- Content/Image tooling: `@nuxt/content`, `@nuxt/image`

## Requirements

- Node.js 20+
- npm
- PostgreSQL (local or remote)

## Entry points

- App entry: `app/app.vue` (Nuxt 4 application shell).
- Server routes: files under `server/api/**` become endpoints automatically.
- Static assets: `public/**` served at site root.
## Project structure

High-level layout:

```
.
├─ app/                    # Nuxt application (Vue components, pages, layouts, assets)
│  ├─ components/          # UI + configurator components
│  ├─ pages/               # Route views
│  └─ layouts/             # App layouts
├─ composables/            # Shared Vue/Nuxt composables
├─ public/                 # Static assets (served as-is)
├─ server/
│  ├─ api/                 # Server API routes (Nitro handlers)
│  ├─ db/                  # Drizzle schema, migrations, DB helpers
│  └─ utils/               # Server utilities (e.g., drizzle composable)
├─ drizzle.config.ts       # Drizzle Kit configuration
├─ nuxt.config.ts          # Nuxt configuration (modules, meta, CSS, etc.)
├─ eslint.config.mjs       # ESLint configuration (via @nuxt/eslint)
├─ tsconfig.json           # TypeScript configuration
├─ qodana.yaml             # Qodana static analysis config (JetBrains)
├─ package.json            # Scripts and dependencies
└─ package-lock.json       # npm lockfile
```

## Setup

Install dependencies:

```bash
npm install
```

Prepare Nuxt (auto-run on install via `postinstall`):

```bash
npm run postinstall
```

Run database migrations (requires a reachable `DATABASE_URL`):

```bash
# Generate SQL from the schema (if you changed it)
npm run db:generate

# Apply migrations
npm run db:migrate

# Optional: UI to inspect schema/migrations
npm run db:studio
```

## Development

Start the dev server at `http://localhost:3000`:

```bash
npm run dev
```

## Build and preview

Production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

For general Nuxt deployment guidance, see the official [deployment docs](https://nuxt.com/docs/getting-started/deployment).

## Scripts

From `package.json`:

- `dev` — Run Nuxt in development.
- `build` — Build the app for production.
- `preview` — Preview the production build.
- `generate` — Generate static pages (SSG).
- `postinstall` — `nuxt prepare` (automatically run on install).
- `db:generate` — Generate migrations from schema (Drizzle Kit).
- `db:migrate` — Apply migrations to the database.
- `db:studio` — Open Drizzle Studio UI.

## API routes (server)

Server handlers live under `server/api`. Key configurator endpoints:

- `GET /api/configurator/services` — List available service items with formatted prices.
- `/api/configurator/interieurByModel?modelId=<MODEL_ID>` — Interieur options for a model. Accepts `modelId` query param.
- Additional endpoints inferred from files in `server/api/configurator/`:
  - `accessories.get.ts`
  - `colorByModel.get.ts`
  - `driverAssistanceOptions.get.ts`
  - `engines.get.ts`
  - `enginesByModel.get.ts`
  - `models.get.ts`
  - `packages.get.ts`
  - `rimsByModel.ts`
  - `specificModelInfo.get.ts`

## Database

- Schema defined in `server/db/schema.ts` (tables: `model`, `engine`, `color`, `model_color`, `wheel_rim`, `model_rim`, `interieur`, `equipment_options`, `equipment_packages`, `package_contents`, `accessory`, `service`).
- Drizzle setup for runtime in `server/utils/drizzle.ts`
- An export of the database Schema (including data) can be found in the repository.


## AI Usage Declaration

- Coding Prompts:
  - using Claude Sonnet 4.5: 
  - Prompts:
    - `I receive the following error with this code snippet: <Error Description>. What is the cause of this issue? Here is the code snippet: <Code Snippet>`
    - `I have the following code snippet: <Code Snippet>. Is there a way to simplify this code snippet?`
    - `I want to implement the following feature: <Feature Description>. What is the best way to do this?`

- README: 
  - using Google Gemini & Claude Sonnet 4.5:
  - Prompt:
    - `Here is the link to my GitHub repository. Based on the files in the repository, generate a README containing TechStack, Projectstructure, Requirements, Entrypoints, and a short description of the project.`
  - The README was adjusted to fit the project, after the initial generation.
