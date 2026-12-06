# Project Architecture

This document is the **v1 architecture blueprint** for `islamic-quotes-api` (implemented incrementally across project milestones). It explains how the codebase is structured so it stays clean, predictable, and easy to extend.

## Architectural Style

The project uses a **Modular Feature-Sliced Layered Architecture** built on **Node.js + Express 5 + TypeScript**:

- **Feature-Sliced (`src/modules/<feature>/`)**: Each domain feature (`health`, `moods`, `quotes`, `stats`) lives in its own folder with its own schema, repository, service, controller, routes, and OpenAPI registration.
- **Layered Separation**: Inside every module, dependencies flow in one direction so business logic stays independent from Express HTTP details.

```mermaid
flowchart LR
    Client["Client / Consumer App"] --> App["src/app.ts (Global Middlewares)"]
    App --> Routes["routes/ -> Module Routes"]
    Routes --> Validate["validate.middleware (Zod -> res.locals.validated)"]
    Validate -- "Invalid" --> ErrMW["error.middleware (422 / 404 / 429 / 500)"]
    Validate -- "Valid" --> Controller["Module Controller (HTTP req/res)"]
    Controller --> Service["Module Service (Pure Business Logic)"]
    Service -- "AppError" --> ErrMW
    Service --> Repo["Module Repository (Data Access)"]
    Repo --> Data["src/data/ (Verified Dataset)"]
    Controller --> Response["Standard JSON Envelope ({ data, meta })"]
    Response --> Client
    ErrMW --> Client
```

## Entry Points (`src/app.ts` vs `src/server.ts`)

- **`src/app.ts`**: Creates and exports the Express instance (`export default app`) without calling `app.listen()`. This allows:
  - **Vercel Serverless** (Singapore region `sin1`) to invoke the Express app directly.
  - **Vitest + Supertest** to test HTTP routes without binding to a network port.
- **`src/server.ts`**: Starts the HTTP listener (`app.listen`) with graceful shutdown (`SIGINT` / `SIGTERM`) for local development, guarded by `if (!env.IS_VERCEL)` so it never runs inside Vercel.

## Folder Structure & Module Anatomy

```text
islamic-quotes-api/
├── docs/                           # Project documentation (including this file)
├── src/
│   ├── app.ts                      # Express app factory (Vercel, server.ts, & Supertest)
│   ├── server.ts                   # Local HTTP listener & graceful shutdown
│   ├── config/
│   │   ├── env.ts                  # Zod-validated environment variables
│   │   ├── constants.ts            # App metadata, pagination defaults, cache constants
│   │   └── openapi.ts              # Central OpenAPI 3.1 generator
│   ├── common/                     # Shared cross-cutting building blocks
│   │   ├── errors/                 # Custom AppError class
│   │   ├── middlewares/            # Validation, global error, rate limit, cache middlewares
│   │   ├── schemas/                # Standard { data, meta } & { error } schemas
│   │   └── utils/                  # Response helper & Pino logger
│   ├── data/                       # Curated & verified datasets (moods, quran, hadith, scholars)
│   ├── modules/                    # Vertical feature modules
│   │   ├── health/
│   │   ├── moods/
│   │   ├── quotes/                 # Example anatomy of a single module:
│   │   │   ├── quote.schema.ts     #   Zod request & response schemas
│   │   │   ├── quote.repository.ts #   Data access interface & implementation
│   │   │   ├── quote.service.ts    #   Pure business logic (no Express imports)
│   │   │   ├── quote.controller.ts #   Thin HTTP handlers
│   │   │   ├── quote.routes.ts     #   Express Router wiring
│   │   │   └── quote.openapi.ts    #   OpenAPI path definitions for this module
│   │   └── stats/
│   └── routes/                     # Root routes & /api/v1 router aggregator
└── tests/                          # Smoke, dataset integrity, unit, and integration tests
```

## Dependency Rule & Express 5 Validation

Dependencies always point inward:

```text
routes -> controllers -> services -> repositories -> data
```

- **Routes** wire paths, middlewares (`validate`, `cache`), and controller handlers. Static routes (like `/random`, `/daily`) must be registered before dynamic params (`/:id`).
- **Controllers** read validated input from `res.locals.validated`, call services, and return responses via `sendSuccess`.
- **Services** contain pure business logic (filtering, search, pagination, daily deterministic hash, randomizer) and **never import `express`**.
- **Repositories** encapsulate data access behind clean interfaces (`findAll`, `findById`).

> **Express 5 Note (`res.locals.validated`)**: In Express 5, `req.query` is a read-only getter. To avoid runtime errors (`TypeError: Cannot set property query`), `validate.middleware.ts` never mutates `req.query` — it stores parsed Zod outputs in `res.locals.validated`.

## Middleware Pipeline Order

Middlewares in `src/app.ts` are mounted in a deliberate order:

1. `app.disable("x-powered-by")` & `app.set("trust proxy", 1)` — accurate client IP behind Vercel's proxy.
2. **Pino HTTP Logger** — JSON logs in production/Vercel, `pino-pretty` only in local dev (`!IS_VERCEL`), silent in tests.
3. **CORS** — read-only public API methods (`GET`, `HEAD`, `OPTIONS`) controlled by `CORS_ORIGIN`.
4. **Helmet** — strict security headers on API routes, with CSP configured so Scalar UI at `/docs` renders cleanly.
5. `express.json()` — request body parsing.
6. **Rate Limiter** — applied to `/api/*` (`express-rate-limit` with standard `RateLimit-*` headers and `429` error envelope).
7. **Routes + Cache-Control** — `/`, `/health`, `/openapi.json`, `/docs`, and `/api/v1/*`.
8. **`notFoundMiddleware`** — catches unmatched routes (`404`).
9. **`globalErrorMiddleware`** — final error handler (always mounted last).

## Standard JSON Response & Error Contract

Every endpoint across all modules uses an **enveloped JSON contract** (`{ data, meta }` on `2xx` and `{ error }` on `4xx`/`5xx`, without redundant `success` booleans since HTTP status codes already convey status). Enveloping keeps `Quote` payloads clean while carrying contextual metadata (`dataset_version`, `date`, `pagination`) directly in JSON with zero browser CORS header friction. Detailed per-endpoint schemas live automatically in `/docs` and `/openapi.json`.

### Single Resource (`2xx`)

```json
{
  "data": {
    "id": "q-001",
    "type": "quran"
  },
  "meta": {
    "dataset_version": "1.0.0"
  }
}
```

_(Example `data` is abbreviated to highlight the envelope structure — full Quote fields such as `moods`, `arabic`, `transliteration`, `translation`, `reflection`, `source`, `verification`, and `media` are defined in `quote.schema.ts` and `/docs`. System routes like `GET /` and `GET /health` return `meta: null`; contextual endpoints like `GET /api/v1/quotes/daily` include extra metadata such as `date` inside `meta`.)_

### Paginated Collection (`2xx`)

```json
{
  "data": [
    {
      "id": "q-001",
      "type": "quran"
    }
  ],
  "meta": {
    "dataset_version": "1.0.0",
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 60,
      "total_pages": 6,
      "has_next": true,
      "has_prev": false
    }
  }
}
```

_(Items inside `data` are abbreviated; each entry follows the full Quote schema.)_

### Error (`4xx` / `5xx`)

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed. Please review the highlighted fields.",
    "details": {
      "mood": "Invalid mood value"
    }
  }
}
```

Centralized handling in `error.middleware.ts`:

- **`422` (`VALIDATION_ERROR`)**: Flattens Zod issues into a `{ field: "message" }` map in `error.details`.
- **`400` / `404` / `429` (`AppError`)**: Preserves custom headers (e.g., `Retry-After`, `RateLimit-*`) and returns structured error codes (`NOT_FOUND`, `QUOTE_NOT_FOUND`, `RATE_LIMIT_EXCEEDED`).
- **`500` (`INTERNAL_SERVER_ERROR`)**: Logs full stack traces server-side while returning a sanitized message (`details: null`) to clients.

## Data & Caching Strategy

- **Typed Static Dataset (`src/data/`)**: v1 stores curated quotes as modular TypeScript files (`moods.ts`, `quran.ts`, `hadith.ts`, `scholars.ts`) behind repository interfaces. This gives sub-millisecond reads, guarantees Vercel bundles all data safely (zero `ENOENT` file-path errors), and makes PR reviews easy.
- **HTTP Cache-Control (Vercel Edge `sin1`)**:

| Endpoint Type                                          | `Cache-Control` Policy                 | Reason                                           |
| ------------------------------------------------------ | -------------------------------------- | ------------------------------------------------ |
| `/health`, `/api/v1/health`, `/api/v1/quotes/random`   | `no-store`                             | Must always return fresh state / new random pick |
| `/api/v1/quotes/daily`                                 | `public, max-age=300, s-maxage=3600`   | Deterministic per date, safe to edge-cache       |
| `/api/v1/quotes`, `/api/v1/moods/:slug/quotes`         | `public, max-age=600, s-maxage=3600`   | Read-heavy filtered collections                  |
| `/api/v1/quotes/:id`, `/api/v1/moods`, `/api/v1/stats` | `public, max-age=3600, s-maxage=86400` | Stable read-only resources                       |

## Testing Architecture

Tests are organized into four focused layers under `tests/`:

- **`tests/smoke.test.ts`**: Fast sanity checks for root and liveness routes.
- **`tests/data/`**: Automated dataset integrity guards (Zod schema compliance, unique IDs, valid mood slugs, non-empty Arabic text, valid `https://` reference URLs).
- **`tests/unit/`**: Pure service and middleware tests without starting an HTTP server.
- **`tests/integration/`**: End-to-end HTTP contract tests via **Vitest + Supertest** (status codes, JSON envelopes, validation errors, headers).

## Adding a New Feature Module

To add a new feature in the future (for example `/api/v1/doa` or `/api/v1/asmaul-husna`):

1. Create `src/modules/<feature>/` with its `*.schema.ts`, `*.repository.ts`, `*.service.ts`, `*.controller.ts`, `*.routes.ts`, and `*.openapi.ts`.
2. Mount the new router in `src/routes/v1.routes.ts`.
3. Register its OpenAPI paths in `src/config/openapi.ts`.
4. Add unit and integration tests under `tests/`.
