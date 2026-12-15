# Contributing

First of all, thank you for your interest to contributing to this project!

## What You Can Contribute

Here are some ways you can help:

- **Report bugs or typos**: Found a bug in the API, a typo in Arabic text/_harakat_, or an inaccurate translation/reference? Opening an Issue helps a lot.
- **Suggest ideas or features**: Have an idea for a new mood, endpoint, or improvement? Feel free to share it in Issues.
- **Add verified quotes**: Help grow the collection of Qur'an verses, Hadith, or scholar quotes.
- **Improve code, tests, or documentation**: Refactoring, writing tests, or making docs clearer is always appreciated.

## Note on Quote Sources (Sanad)

Since we want to keep every quote accurate and traceable:

- **Al-Qur'an**: Please copy Arabic text (with _harakat_) from trusted sources such as [Qur'an Kemenag](https://quran.kemenag.go.id/), [Tanzil.net](https://tanzil.net/), or [Quran.com](https://quran.com/), and include the exact Surah name and Ayah number.
- **Hadith**: Please use verified **Sahih** or **Hasan** Hadith only, along with the narrator, book/collection, hadith number, and a reference link (such as [Sunnah.com](https://sunnah.com/) or [Dorar.net](https://dorar.net/en)).
- **Scholar Quotes**: Please include the scholar's name and a clear book or historical reference.

### Adding Quotes

To add a new quote, append your entry to the matching file and follow its ID prefix (validated automatically by `pnpm verify`):

- `src/data/quotes/quran.ts` → ID prefix `q-xxx` (e.g., `q-025`)
- `src/data/quotes/hadith.ts` → ID prefix `h-xxx` (e.g., `h-019`)
- `src/data/quotes/scholars.ts` → ID prefix `s-xxx` (e.g., `s-013`)

## Adding a New Feature Module

To add a new feature in the future (for example `/api/v1/doa` or `/api/v1/asmaul-husna`), follow the modular layout explained in [Project Architecture](docs/ARCHITECTURE.md):

1. Create `src/modules/<feature>/` with its `*.schema.ts`, `*.repository.ts`, `*.service.ts`, `*.controller.ts`, `*.routes.ts`, and `*.openapi.ts`.
2. Mount the new router in `src/routes/v1.routes.ts`.
3. Register its OpenAPI paths in `src/config/openapi.ts`.
4. Add unit and integration tests under `tests/`.

## Requirements

- [Node.js](https://nodejs.org/) `>= 22.0.0`
- [pnpm](https://pnpm.io/) `>= 11.x`

## Development

Follow these steps to run and test the project locally before opening a Pull Request:

### 1. Fork & Clone

Fork this repo and then clone your fork:

```bash
git clone https://github.com/<your-username>/islamic-quotes-api
cd islamic-quotes-api
```

### 2. Create a Branch

```bash
git checkout -b feat/your-feature-name
```

### 3. Install Dependencies & Setup Environment

```bash
pnpm install
cp .env.example .env
```

### 4. Run Locally & Make Your Changes

```bash
pnpm dev
```

> [!NOTE]
> The local server will start on `http://localhost:3000` (or the `PORT` configured in your `.env`). For interactive docs at `http://localhost:3000/docs`

### 5. Run Checks Before Opening a PR

Before pushing your branch, make sure all checks pass:

```bash
pnpm verify # lint -> format -> typecheck -> test -> build
```

You can auto-fix formatting or lint issues with:

```bash
pnpm lint:fix
pnpm format
```

> [!TIP]
> Run `pnpm lint:fix` first before `pnpm format` because `eslint --fix` can change code structure, and then tidy up result with `pnpm format`.

### 6. Commit & Open a Pull Request

Commit your changes and then push your branch.

## Thank You!

Once again, Thank you for your contribution!
