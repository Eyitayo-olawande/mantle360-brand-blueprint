CREATE TABLE public.demo_requests (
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
GRANT ALL ON public.demo_requests TO service_role;
ALTER TABLE public.demo_requests ENABLE ROW LEVEL SECURITY;
CREATE INDEX demo_requests_created_at_idx ON public.demo_requests (created_at DESC);