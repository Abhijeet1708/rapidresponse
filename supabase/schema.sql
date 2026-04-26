-- Enable UUIDs
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Tables
CREATE TABLE Organizations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE Properties (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID NOT NULL REFERENCES Organizations(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    logo_url TEXT,
    floor_map_url TEXT,
    qr_token TEXT UNIQUE NOT NULL,
    escalation_threshold_seconds INTEGER DEFAULT 60,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Note: We use auth.users for authentication, and attach roles via this table
-- Since enums in Postgres can be tricky to alter, we use a custom type if desired,
-- but we'll stick to a simple text check constraint for ease of setup.
CREATE TABLE Users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    property_id UUID NOT NULL REFERENCES Properties(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('Responder', 'Manager', 'Superadmin')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE Incidents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    property_id UUID NOT NULL REFERENCES Properties(id) ON DELETE CASCADE,
    category TEXT NOT NULL CHECK (category IN ('Medical', 'Fire', 'Security Threat', 'Assault', 'Flood', 'Power Failure', 'Other')),
    location_details TEXT,
    floor TEXT,
    room TEXT,
    coord_x FLOAT,
    coord_y FLOAT,
    description TEXT,
    media_urls TEXT[],
    status TEXT DEFAULT 'Reported' CHECK (status IN ('Reported', 'Acknowledged', 'Responding', 'Escalated', 'Resolved')),
    assigned_user_id UUID REFERENCES Users(id) ON DELETE SET NULL,
    audit_log JSONB DEFAULT '[]'::JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IncidentMessages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    incident_id UUID NOT NULL REFERENCES Incidents(id) ON DELETE CASCADE,
    sender_id UUID REFERENCES Users(id) ON DELETE SET NULL, -- Guest messages will have NULL sender_id
    message_body TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. RLS Policies
ALTER TABLE Organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE Properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE Users ENABLE ROW LEVEL SECURITY;
ALTER TABLE Incidents ENABLE ROW LEVEL SECURITY;
ALTER TABLE IncidentMessages ENABLE ROW LEVEL SECURITY;

-- Note: In a production app, more complex RLS would check the JWT claims or user role.
-- For this MVP, anyone can insert into Incidents (guest).
-- Staff can see properties/incidents matching their property_id.

-- Guests can create incidents anonymously 
CREATE POLICY "Guests can create incidents" ON Incidents FOR INSERT WITH CHECK (true);
CREATE POLICY "Guests can view their own incident via tracking" ON Incidents FOR SELECT USING (true); -- Usually restricted by an incident token, simplified here.

-- 3. Functions & Triggers
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_incidents_updated_at
BEFORE UPDATE ON Incidents
FOR EACH ROW
EXECUTE PROCEDURE update_updated_at_column();
