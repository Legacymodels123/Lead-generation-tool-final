# Legacy Lead Intelligence

Premium internal B2B lead intelligence platform for **Legacy Models Group / Holland Oto**. Find companies, enrich data, discover business emails from public sources, score confidence, store evidence, and export HubSpot-ready data.

## Tech Stack

- **Next.js 15** (App Router) + TypeScript
- **Tailwind CSS** + shadcn/ui components
- **Supabase** (Postgres + Auth)
- **Zod** validation
- Agent abstractions for OpenAI/Claude, search (Brave/Tavily/SerpAPI), and crawling (Firecrawl/basic)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/schema.sql` in the SQL Editor
3. Run `supabase/seed.sql` for HubSpot dropdown values and demo data
4. Enable Email auth under Authentication → Providers

### 3. Environment variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key (API routes) |
| `OPENAI_API_KEY` or `ANTHROPIC_API_KEY` | AI provider (optional — uses mock if unset) |
| `SEARCH_PROVIDER` | `brave`, `tavily`, or `serpapi` |
| `SEARCH_API_KEY` | Search API key (optional — uses mock if unset) |
| `FIRECRAWL_API_KEY` | Optional crawler enhancement |

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Demo account

- **Email:** `levi@legacy.com`
- **Password:** `legacy123`

Email confirmation is enabled in Supabase; the demo account is pre-confirmed for local testing.

### 5. Build for production

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add all environment variables from `.env.example`
4. Deploy — Vercel auto-detects Next.js

## Project Structure

```
app/
  (auth)/login/          # Supabase auth
  (dashboard)/           # Main app pages
  api/                   # REST API routes
components/
  ui/                    # shadcn/ui primitives
  layout/                # AppShell, Sidebar, Header
  shared/                # DataTable, badges, drawers
  companies/ contacts/   # Domain components
lib/
  supabase/              # Client, server, middleware
  agents/                # Research, discovery, verification
  email/                 # Patterns, confidence scoring
  search/ crawler/       # Provider abstractions
  hubspot/               # CSV export mappings
  types/ validations/    # TypeScript + Zod
supabase/
  schema.sql             # Full database schema
  seed.sql               # Demo data + HubSpot values
```

## Features

- **Companies & Contacts** — Full CRUD, filters, bulk actions, CSV import
- **Email Discovery** — 3-panel UI with pattern detection and confidence scoring
- **Evidence Storage** — Source URLs and snippets for every data point
- **Review Queue** — Approve / reject / suppress workflow
- **Research Runs** — Track enrichment and discovery jobs
- **Exports** — CSV for companies, contacts, HubSpot-ready formats, evidence
- **Dashboard** — Pipeline metrics and quick actions

## Data Quality Rules

- Never mark inferred emails as certain without public evidence or verification
- Store source URLs + evidence snippets for every data point
- Never overwrite approved data automatically
- New research creates suggestions, not blind replacements

## Confidence Scoring

Implemented in `lib/email/confidence.ts`:

| Factor | Points |
|--------|--------|
| Exact on official website | +50 |
| Exact on reliable public source | +40 |
| Same domain | +15 |
| Name matches | +20 |
| Pattern proven 2+ examples | +20 |
| MX exists | +10 |
| Verification positive | +25 |
| Catch-all | -20 |
| No evidence URL | -25 |
| Pattern-only guess | -40 |

Labels: 90–100 Confirmed, 75–89 High, 55–74 Medium, 30–54 Low, &lt;30 Do not use

## License

Internal use — Legacy Models Group / Holland Oto
