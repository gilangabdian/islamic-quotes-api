# Project Architecture

This document explains how `islamic-quotes-api` is structured so it stays clean, easy to maintain, and simple to extend when new features are added.

## Architectural Style

The project uses a **Modular Feature-Sliced Layered Architecture** built on **Node.js + Express 5 + TypeScript**:

- **Feature-Sliced (`src/modules/<feature>/`)**: Each domain feature (such as `quotes`, `moods`, `health`, `stats`) lives in its own folder with its own schema, repository, service, controller, routes, and OpenAPI definition.
- **Layered Separation**: Inside each module, responsibilities flow in one direction so business logic stays decoupled from Express HTTP details.

```mermaid
flowchart LR
    Client["Client / Consumer App"] --> App["src/app.ts (Express App & Middlewares)"]
    App --> Routes["routes/ -> Module Routes"]
    Routes --> Validate["validate.middleware (Zod -> res.locals.validated)"]
    Validate --> Controller["Module Controller (HTTP req/res)"]
    Controller --> Service["Module Service (Pure Business Logic)"]
    Service --> Repo["Module Repository (Data Access)"]
    Repo --> Data["src/data/ (Verified Dataset)"]
    Controller --> Response["Standard JSON Envelope ({ data, meta })"]
    Response --> Client
```

## Entry Points (`app.ts` vs `server.ts`)

- **`src/app.ts`**: Creates and exports the Express application (`export default app`) without calling `app.listen()`. This allows:
  - **Vercel Serverless** (Singapore region `sin1`) to run the app directly.
  - **Vitest + Supertest** to test HTTP routes without binding to a network port.
- **`src/server.ts`**: Starts the HTTP listener (`app.listen`) with graceful shutdown (`SIGINT` / `SIGTERM`) for local development, guarded so it does not run inside Vercel.

## Folder Structure

```text
islamic-quotes-api/
├── docs/                           # Project documentation (including this file)
├── src/
│   ├── app.ts                      # Express app factory (used by Vercel, server.ts, & tests)
│   ├── server.ts                   # Local HTTP listener & graceful shutdown
│   ├── config/
│   │   ├── env.ts                  # Zod-validated environment variables
│   │   ├── constants.ts            # App metadata, pagination defaults, cache settings
│   │   └── openapi.ts              # Central OpenAPI 3.1 generator
│   ├── common/                     # Shared building blocks across all modules
│   │   ├── errors/                 # Custom AppError class
│   │   ├── middlewares/            # Validation, global error, rate limit, cache middlewares
│   │   ├── schemas/                # Standard { data, meta } & { errors } schemas
│   │   └── utils/                  # Response helpers & Pino logger
│   ├── data/                       # Curated & verified datasets (moods, quran, hadith, scholars)
│   ├── modules/                    # Vertical feature modules
│   │   ├── health/
│   │   ├── moods/
│   │   ├── quotes/
│   │   └── stats/
│   └── routes/                     # Root routes & /api/v1 router aggregator
└── tests/                          # Smoke, data integrity, unit, and integration tests
```

## Dependency Rule

Dependencies always point inward:

```text
routes -> controllers -> services -> repositories -> data
```

- **Routes** wire paths, middlewares, and controller handlers.
- **Controllers** read validated input from `res.locals.validated`, call services, and return standard JSON responses.
- **Services** contain pure business logic (filtering, searching, pagination, daily hash, randomizer) and never import `express`.
- **Repositories** encapsulate how data is read (`findAll`, `findById`, etc.).

## Adding a New Feature Module

To add a new feature in the future (for example `/api/v1/doa` or `/api/v1/asmaul-husna`):

1. Create a new folder under `src/modules/<feature>/` containing its `*.schema.ts`, `*.repository.ts`, `*.service.ts`, `*.controller.ts`, `*.routes.ts`, and `*.openapi.ts`.
2. Mount the new router in `src/routes/v1.routes.ts`.
3. Register its OpenAPI paths in `src/config/openapi.ts`.
4. Add corresponding unit and integration tests under `tests/`.
