-- Enable PostGIS extension
CREATE EXTENSION IF NOT EXISTS postgis;

-- Create issues table
CREATE TABLE issues (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    image_url TEXT,
    latitude FLOAT,
    longitude FLOAT,
    category TEXT,
    severity INTEGER CHECK (severity >= 1 AND severity <= 10),
    description TEXT,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'resolved')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Note: In a real Supabase setup, you might want to use geography types for postgis,
-- e.g., location GEOGRAPHY(POINT, 4326), but float lat/lon works well for simple cases.
