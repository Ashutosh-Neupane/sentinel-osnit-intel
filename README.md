# Sentinel OSINT Intel

Full-stack OSINT console: a React dashboard backed by Express, SQLite, and pluggable data adapters. Search runs on the server so API keys stay off the client. Optional Gemini summaries run via `POST /api/summary` using `GEMINI_API_KEY` on the server only.

## Architecture

| Area | Location | Role |
|------|----------|------|
| HTTP API | `src/server/http/` | Express app wiring, Vite middleware (dev) or static `dist` (prod) |
| Routes | `src/server/http/routes/` | Health, search persistence, AI summary |
| OSINT pipeline | `src/server/core/` | Orchestration, normalization, entity resolution, risk scoring |
| Adapters | `src/server/adapters/` | GitHub, News, SERP integrations |
| Database | `src/server/db.ts` | SQLite (`osint.db` at repo root) |
| UI | `src/App.tsx`, `src/views/`, `src/components/` | Dashboard, report, modals |
| Client logic | `src/hooks/` | Search, summary fetch, PDF export |

## Prerequisites

- Node.js 24 (see `.nvmrc`)
- npm

## Environment

Copy the example file and fill in values:

```bash
cp .env.example .env.local
```

`.env.local` overrides `.env` for the same variable names (see `src/server/config/loadEnv.ts`).

### Example file (`.env.example`)

```env
# --- Core ---
PORT=3000
# NODE_ENV=development
APP_URL=http://localhost:3000

# --- Google Gemini (server-side summaries via POST /api/summary) ---
GEMINI_API_KEY=
# GEMINI_MODEL=gemini-2.0-flash

# --- OSINT data sources (used by adapters when set) ---
SERP_API_KEY=
NEWS_API_KEY=
GITHUB_TOKEN=
WHOIS_API_KEY=

# --- Dev tooling ---
# DISABLE_HMR=false
```

### Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GEMINI_API_KEY` | For AI summaries | Google AI API key (server-side only; never bundled to the browser) |
| `GEMINI_MODEL` | No | Gemini model id (default: `gemini-2.0-flash`) |
| `PORT` | No | HTTP port (default: `3000`) |
| `NODE_ENV` | No | Set to `production` for static assets from `dist` |
| `APP_URL` | No | Public base URL if you deploy behind a domain |
| `SERP_API_KEY` | No | SerpAPI or compatible search key |
| `NEWS_API_KEY` | No | News API key |
| `GITHUB_TOKEN` | No | GitHub API token (higher rate limits) |
| `WHOIS_API_KEY` | No | Reserved for future WHOIS adapter |
| `DISABLE_HMR` | No | Set to `true` to disable Vite HMR |

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or your `PORT`).

## Production build

```bash
npm run build
npm start
```

The server reads `dist/` for static assets when `NODE_ENV=production`. Ensure `GEMINI_API_KEY` and adapter keys are present in the environment for that process.

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Express + Vite middleware (single process) |
| `npm run build` | Vite client build to `dist/` |
| `npm start` | Serve the API and the built client (run `npm run build` first) |
| `npm run preview` | Vite preview (client only; use `dev` for full stack) |
| `npm run lint` | Typecheck (`tsc --noEmit`) |

## API

- `GET /api/health` — liveness
- `POST /api/search` — body `{ "entity": "string" }`; runs orchestrator and stores results
- `GET /api/search/:id` — load a saved search
- `POST /api/summary` — body `{ "entity": "string", "records": OSINTRecord[] }`; returns `{ "summary": "markdown" }`

## License

Private / use per your organization’s policy.
