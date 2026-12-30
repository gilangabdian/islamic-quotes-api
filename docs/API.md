# API Reference

Quick reference for the **Islamic Quotes API (v1)**. For interactive request testing and complete field-level schemas, open the live Scalar documentation at `/docs` or fetch the OpenAPI 3.1 spec at `/openapi.json`.

## Base URL

- **Live URL**: `https://islamic-quote-api.vercel.app`
- **Interactive Docs (Scalar)**: `https://islamic-quote-api.vercel.app/docs`

## Endpoints

| Method | Endpoint                         | Description                                                        |
| ------ | -------------------------------- | ------------------------------------------------------------------ |
| `GET`  | `/`                              | API discovery index and endpoint links                             |
| `GET`  | `/health`                        | Shallow liveness probe (`no-store`)                                |
| `GET`  | `/openapi.json`                  | Auto-generated OpenAPI 3.1 JSON specification                      |
| `GET`  | `/docs`                          | Interactive Scalar API documentation UI                            |
| `GET`  | `/api/v1/health`                 | Readiness probe with dataset version and quote/mood counts         |
| `GET`  | `/api/v1/quotes`                 | List verified quotes with filters, keyword search, and pagination  |
| `GET`  | `/api/v1/quotes/random`          | Get one random verified quote (supports filters & `exclude`)       |
| `GET`  | `/api/v1/quotes/random/card.svg` | Render a random verified quote as an embeddable SVG card           |
| `GET`  | `/api/v1/quotes/daily`           | Deterministic Quote of the Day by UTC date & optional mood         |
| `GET`  | `/api/v1/quotes/daily/card.svg`  | Render the deterministic daily quote as an embeddable SVG card     |
| `GET`  | `/api/v1/quotes/:id/card.svg`    | Render a specific verified quote by ID as an embeddable SVG card   |
| `GET`  | `/api/v1/quotes/:id`             | Get a single verified quote by ID (`q-001`, `h-001`, `s-001`)      |
| `GET`  | `/api/v1/moods`                  | List all canonical moods with bilingual ID/EN labels & quote count |
| `GET`  | `/api/v1/moods/:slug/quotes`     | List paginated verified quotes for a specific mood slug            |
| `GET`  | `/api/v1/stats`                  | Dataset totals and breakdowns by type, authenticity, and mood      |

## Query Parameters

| Parameter      | Endpoints                                          | Values / Format                                                                                                                  |
| -------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `mood`         | `/quotes`, `/quotes/random`, `/quotes/daily`       | `anxious`, `heartbroken`, `unmotivated`, `grateful`, `repentant`, `tired`, `angry`, `lonely`, `confused`, `distracted`, `empty`  |
| `type`         | `/quotes`, `/quotes/random`, `/moods/:slug/quotes` | `quran`, `hadith`, `scholar`                                                                                                     |
| `authenticity` | `/quotes`, `/quotes/random`, `/moods/:slug/quotes` | `quran`, `sahih`, `hasan`, `scholar_verified`                                                                                    |
| `q`            | `/quotes`, `/moods/:slug/quotes`                   | Case-insensitive keyword search (max 100 chars)                                                                                  |
| `page`         | `/quotes`, `/moods/:slug/quotes`                   | Page number, `>= 1` (default `1`)                                                                                                |
| `limit`        | `/quotes`, `/moods/:slug/quotes`                   | Items per page, `1..50` (default `10`)                                                                                           |
| `exclude`      | `/quotes/random`                                   | Comma-separated quote IDs to avoid repeats (e.g., `q-001,h-002`)                                                                 |
| `date`         | `/quotes/daily`, `/quotes/daily/card.svg`          | Valid calendar UTC date in `YYYY-MM-DD` format (defaults to today UTC)                                                           |
| `theme`        | `/quotes/*/card.svg`                               | Cozy Lo-Fi: `cream` (default), `matcha`, `twilight` · Modern: `emerald`, `dark`, `light` · Minimalist: `clear`, `ink`, `paper`   |
| `lang`         | `/quotes/*/card.svg`                               | `en` (default), `id`                                                                                                             |
| `reflection`   | `/quotes/*/card.svg`                               | `true` (default) or `false` — show/hide the short reflection block                                                               |
| `arabic`       | `/quotes/*/card.svg`                               | `false` (default) or `true` — show/hide original Arabic script                                                                   |
| `badge`        | `/quotes/*/card.svg`                               | `true` or `false` — show/hide mood badge (defaults to `true` on cozy/modern themes, `false` on minimalist `clear`/`ink`/`paper`) |

## Quick Examples

### Fetch a Random Quote by Mood

```bash
curl "https://islamic-quote-api.vercel.app/api/v1/quotes/random?mood=anxious&exclude=q-001"
```

```json
{
  "data": {
    "id": "q-002",
    "type": "quran",
    "moods": ["anxious", "tired"],
    "arabic": "إِنَّ مَعَ ٱلْعُسْرِ يُسْرًۭا",
    "transliteration": "Inna ma‘al-‘usri yusrā(n).",
    "translation": {
      "id": "Sesungguhnya beserta kesulitan ada kemudahan.",
      "en": "Indeed, with hardship [will be] ease."
    },
    "reflection": {
      "id": "Allah mengulang janji kemudahan dua kali agar hatimu benar-benar yakin bahwa masa berat ini akan berlalu.",
      "en": "Allah repeats the promise of ease twice so your heart can rest assured that this heavy season will pass."
    },
    "source": {
      "reference": "QS. Al-Insyirah: 6",
      "book": "Al-Quran",
      "chapter": "Al-Insyirah",
      "number": "6",
      "narrator": null,
      "authenticity": "quran"
    },
    "verification": {
      "status": "verified",
      "reference_url": "https://quran.com/94/6",
      "translation_source": {
        "id": "Kemenag RI (2019)",
        "en": "Saheeh International"
      }
    }
  },
  "meta": {
    "dataset_version": "1.0.0"
  }
}
```

### Embed a Dynamic SVG Quote Card (GitHub README / Blog)

```markdown
![Daily Islamic Quote](https://islamic-quote-api.vercel.app/api/v1/quotes/daily/card.svg?theme=cream&lang=en)
```

You can customize the style (**Cozy Lo-Fi**: `cream`, `matcha`, `twilight`; **Modern**: `emerald`, `dark`, `light`; **Minimalist**: `clear`, `ink`, `paper`), language (`en`, `id`), mood, reflection visibility, mood badge (`badge=true|false`), or optional Arabic script:

```bash
curl "https://islamic-quote-api.vercel.app/api/v1/quotes/q-047/card.svg?theme=clear&lang=en&arabic=true&reflection=false"
```

### Validation Error Example (`422 Unprocessable Entity`)

```bash
curl "https://islamic-quote-api.vercel.app/api/v1/quotes?mood=unknown&limit=999"
```

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed. Please review the highlighted fields.",
    "details": {
      "mood": "Invalid option: expected one of \"anxious\"|\"heartbroken\"|\"unmotivated\"|\"grateful\"|\"repentant\"|\"tired\"|\"angry\"|\"lonely\"|\"confused\"|\"distracted\"|\"empty\"",
      "limit": "Limit must be at most 50"
    }
  }
}
```

## Rate Limiting & Caching

- All `/api/*` endpoints are rate-limited (default `100` requests per `15` minutes per IP) with standard `RateLimit-Limit`, `RateLimit-Remaining`, and `RateLimit-Reset` response headers. Exceeding the limit returns HTTP `429` (`RATE_LIMIT_EXCEEDED`).
- Shallow `/health` liveness checks are excluded from rate limiting.
- Read-only endpoints include CDN-friendly `Cache-Control` headers (`s-maxage`), while `/health`, `/api/v1/health`, `/api/v1/quotes/random`, and all error responses always return `Cache-Control: no-store`.
