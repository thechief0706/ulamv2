-- Enable trigram extension for search
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Dishes table
CREATE TABLE IF NOT EXISTS dishes (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    ingredients JSONB NOT NULL DEFAULT '[]', -- Array of {name, amount}
    instructions TEXT[] NOT NULL DEFAULT '{}',
    category TEXT,
    is_healthy BOOLEAN DEFAULT FALSE,
    is_trending BOOLEAN DEFAULT FALSE,
    image_url TEXT,
    source_url TEXT UNIQUE NOT NULL,
    prep_time_minutes INT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Scraping Logs table
CREATE TABLE IF NOT EXISTS scraping_logs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    source TEXT NOT NULL,
    status TEXT NOT NULL,
    dishes_found INT DEFAULT 0,
    error_message TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_dishes_slug ON dishes(slug);
CREATE INDEX IF NOT EXISTS idx_dishes_source_url ON dishes(source_url);
CREATE INDEX IF NOT EXISTS idx_dishes_is_healthy ON dishes(is_healthy);
CREATE INDEX IF NOT EXISTS idx_dishes_is_trending ON dishes(is_trending);
CREATE INDEX IF NOT EXISTS idx_dishes_category ON dishes(category);
-- Trigram index for fuzzy search on name
CREATE INDEX IF NOT EXISTS idx_dishes_name_trgm ON dishes USING gin (name gin_trgm_ops);
