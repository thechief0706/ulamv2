# UlamV2 Architecture Overview

UlamV2 is a serverless application designed to scrape, store, and display curated Filipino recipe ideas.

## High-Level Architecture

The application follows a decoupled pattern between data acquisition and data presentation:

1.  **Data Acquisition (Scraper):** A standalone Node.js script utilizes `cheerio` to parse recipes from source websites (e.g., Panlasang Pinoy). It performs administrative upserts into the Supabase database using the `service_role` key.
2.  **Storage Layer:** Supabase (PostgreSQL) acts as the primary data store, using JSONB columns for ingredients and trigram indexes for performant search.
3.  **Data Presentation (Frontend):** A Next.js (App Router) application fetches data from Supabase using the client-side `supabase-js` library.

## Component Breakdown

- **`app/`**: Next.js App Router for routing and server/client components.
- **`components/`**: Shared UI components (Navbar, Footer).
- **`lib/`**:
  - `supabase.ts`: Initialized `supabase-js` client (anon key) for public data fetching.
  - `supabase-admin.ts`: Initialized `supabase-js` client (service_role key) for scraping scripts.
  - `recipes.ts`: Data fetching helpers used by the frontend.
- **`scripts/`**: The scraper logic.
- **`supabase/`**: Migration scripts and schema definition.
- **`docs/`**: Project documentation.

## Data Flow

### 1. Scraping Pipeline
*   **Trigger:** Manual execution or GitHub Actions (cron).
*   **Logic:** `scripts/scraper.ts` fetches target pages, extracts structured data (name, ingredients, instructions), and performs an `upsert` in Supabase using the `source_url` as a unique constraint.

### 2. Frontend Fetching
*   **Trigger:** Client-side requests in `app/page.tsx` via `useEffect` / `useState`.
*   **Security:** Row Level Security (RLS) is enabled on the `dishes` table. A public policy allows `SELECT` operations for the `anon` Supabase client.

## Key Developer Notes

- **Database:** PostgreSQL schema utilizes JSONB for ingredients, allowing flexible storage. Trigram index (`pg_trgm`) is enabled for efficient fuzzy name search.
- **Extending the Scraper:** When adding new sources, implement a specific parser function in `scripts/scraper.ts` and handle site-specific HTML structures.
- **Environment Management:** Sensitive keys (service_role) reside in GitHub Secrets (for scraping) and `.env.local` (for development).
