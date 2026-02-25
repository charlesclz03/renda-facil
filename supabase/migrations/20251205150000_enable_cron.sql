-- Enable required extensions
create extension if not exists pg_cron;
create extension if not exists pg_net;

-- Schedule the check-renewals function to run every day at 9:00 AM UTC
-- Note: Replace PROJECT_REF and SERVICE_ROLE_KEY with actual values in production
select cron.schedule(
  'check-renewals-daily',
  '0 9 * * *', -- At 09:00
  $$
  select
    net.http_post(
      -- The URL should be your deployed Edge Function URL
      url:='https://YOUR_PROJECT_REF.supabase.co/functions/v1/check-renewals',
      -- We use the Service Role Key to bypass RLS/Auth if needed, or Anon key
      headers:='{"Content-Type": "application/json", "Authorization": "Bearer YOUR_SERVICE_ROLE_KEY"}'::jsonb,
      body:='{}'::jsonb
    ) as request_id;
  $$
);

-- Also schedule Rent Update check (October 1st)
select cron.schedule(
  'rent-update-october',
  '0 9 1 10 *', -- At 09:00 on day-of-month 1 in October
  $$
  select
    net.http_post(
      url:='https://YOUR_PROJECT_REF.supabase.co/functions/v1/check-renewals', -- Can implement separate function or use query param
      headers:='{"Content-Type": "application/json", "Authorization": "Bearer YOUR_SERVICE_ROLE_KEY"}'::jsonb,
      body:='{"checkType": "rent_update"}'::jsonb
    ) as request_id;
  $$
);
