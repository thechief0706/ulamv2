# Supabase Setup Guide for UlamV2

Follow these steps to set up Supabase for your project.

## 1. Create a Supabase Project
1. Go to [database.new](https://database.new) and create a new project.
2. Note your **Project URL** and **API Key (anon public)** from the project settings.

## 2. Install Supabase CLI
You will need the Supabase CLI for local development and migrations.
```bash
npm install -D supabase
```

## 3. Initialize & Link Project
1. Login to your Supabase account:
   ```bash
   npx supabase login
   ```
2. Initialize Supabase in your project root:
   ```bash
   npx supabase init
   ```
3. Link your local project to the remote one:
   ```bash
   npx supabase link --project-ref <your-project-id>
   ```

## 4. Apply Database Schema
Apply the schema defined in `supabase/schema.sql` to your remote database via the Supabase Dashboard SQL Editor:
1. Open your project on [Supabase Dashboard](https://supabase.com/dashboard).
2. Go to **SQL Editor**.
3. Create a **New query**.
4. Copy and paste the contents of `supabase/schema.sql`.
5. Click **Run**.

## 5. Configure Environment Variables
Create a `.env.local` file in your project root and add your Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

## 6. Initialize Supabase Client
Create a client helper in `lib/supabase.ts`:

```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```
