# Changelog

All notable changes to **Islamic Quotes API** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-26

### Added

- **Verified Dataset (`72` quotes across `6` canonical moods)**:
  - `30` Al-Qur'an verses with Uthmani Arabic, **LPMQ Kemenag RI (2019)** Indonesian translation & transliteration, and **Saheeh International** English translation.
  - `24` Sahih & Hasan Hadith narrations verified clause-for-clause against Sunnah.com (`23` Sahih, `1` Hasan).
  - `18` classical scholar quotes verified verbatim against primary classical works (`Al-Maktaba Al-Shamela`).
  - `6` canonical bilingual moods (`anxious`, `heartbroken`, `unmotivated`, `grateful`, `repentant`, `tired`) with `18–32` quotes per mood and original bilingual short reflections.
- **Core Public REST API (`/api/v1`)**:
  - `GET /` — API discovery index.
  - `GET /health` & `GET /api/v1/health` — Shallow liveness and readiness/dataset probes.
  - `GET /api/v1/quotes` — Paginated list with `mood`, `type`, `authenticity`, and keyword `q` filters.
  - `GET /api/v1/quotes/random` — Smart random quote with `exclude` support to avoid immediate repeats.
  - `GET /api/v1/quotes/daily` — Deterministic Quote of the Day by UTC date and optional mood.
  - `GET /api/v1/quotes/:id` — Single quote lookup (`q-xxx`, `h-xxx`, `s-xxx`).
  - `GET /api/v1/moods` & `GET /api/v1/moods/:slug/quotes` — Canonical moods with dynamic counts and mood-filtered feeds.
  - `GET /api/v1/stats` — Live dataset coverage breakdowns by type, authenticity, and mood.
- **Dynamic Embeddable SVG Quote Cards (`card.svg`)**:
  - `GET /api/v1/quotes/daily/card.svg`, `/random/card.svg`, and `/:id/card.svg` (`image/svg+xml`, `Cross-Origin-Resource-Policy: cross-origin`).
  - `6` themes: Cozy Lo-Fi watercolor cards (`cream`, `matcha`, `twilight`) and Modern Clean cards (`emerald`, `dark`, `light`).
  - Harakat-aware Arabic RTL wrapping with isolated BiDi lines, Mood-First header badge synced to `?mood=`, and zero ellipsis truncation.
- **Interactive OpenAPI 3.1 Docs & Branding**:
  - Auto-generated OpenAPI 3.1 spec at `GET /openapi.json` with named `200`/`404`/`422` examples.
  - Scalar interactive UI at `GET /docs` (`moon` theme + Emerald accent, Quickstart, and 6-theme `SVG Card Themes` live showcase).
  - Bundled custom SVG favicon at `GET /favicon.svg` and `GET /favicon.ico`.
- **Production Hardening, Testing & CI/CD**:
  - Standardized `{ data, meta }` / `{ error }` JSON contract, Zod v4 request validation, global error handling, CORS, Helmet, per-IP rate limiting, Pino structured logging, and CDN `Cache-Control` headers.
  - `96` automated tests (unit, dataset integrity, and Supertest integration) across `12` test suites.
  - Native `NodeNext` ESM production deployment on Vercel Singapore (`sin1`) at `https://islamic-quote-api.vercel.app` and GitHub Actions CI (`Node 22 & 24`, `pnpm 12`).
