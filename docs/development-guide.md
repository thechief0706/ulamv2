# Development Guide: UlamV2

This guide covers running the project, debugging, and useful Supabase CLI commands.

## Development Commands

- **Start Development Server:**
  ```bash
  npm run dev
  ```
  Access the app at `http://localhost:3000`.

- **Build for Production:**
  ```bash
  npm run build
  ```

- **Run Linting:**
  ```bash
  npm run lint
  ```

- **Run Typechecking:**
  ```bash
  npm run typecheck
  ```
  *(Add `"typecheck": "tsc --noEmit"` to `package.json` scripts if not already present)*

- **Run Scraper Script:**
  ```bash
  npx ts-node scripts/scraper.ts
  ```

## Supabase Development Commands

Ensure you have the Supabase CLI installed (`npm install -D supabase`).

- **Login to Supabase:**
  ```bash
  npx supabase login
  ```

- **Initialize Local Project:**
  ```bash
  npx supabase init
  ```

- **Link to Remote Project:**
  ```bash
  npx supabase link --project-ref <your-project-id>
  ```

- **Check Status:**
  ```bash
  npx supabase status
  ```

- **Push Migrations:**
  ```bash
  npx supabase db push
  ```

## Debugging

- **Environment Variables:** Ensure `.env.local` is present with required keys (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`).
- **Logs:** 
  - Check Next.js console output for server-side errors.
  - Check browser console (F12) for client-side issues.
  - Review `scraping_logs` table in Supabase Dashboard to debug scraper runs.
