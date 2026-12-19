-- Schema for self-hosted Postgres (DigitalOcean Managed Postgres).
-- Run once against the database:  psql "$DATABASE_URL" -f db/schema.sql
-- Same columns as the Lovable Cloud table in drizzle/migrations/0000_migration.sql,
-- without the Supabase-only parts (service_role grant and row level security).
-- gen_random_uuid() is built in on PostgreSQL 13 and later.

CREATE TABLE IF NOT EXISTS public.demo_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  work_email text NOT NULL,
  organization text NOT NULL,
  job_title text NOT NULL,
  industry text NOT NULL,
  country text NOT NULL,
  goals text[] NOT NULL DEFAULT '{}',
  message text,
  consent boolean NOT NULL DEFAULT false,
  source text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS demo_requests_created_at_idx
  ON public.demo_requests (created_at DESC);

-- Email delivery status, added when the demo form started sending emails.
-- "Accepted" means the email provider accepted the message; bounces show in the provider dashboard.
ALTER TABLE public.demo_requests ADD COLUMN IF NOT EXISTS team_notified_at timestamptz;
ALTER TABLE public.demo_requests ADD COLUMN IF NOT EXISTS acknowledged_at timestamptz;
ALTER TABLE public.demo_requests ADD COLUMN IF NOT EXISTS email_error text;
