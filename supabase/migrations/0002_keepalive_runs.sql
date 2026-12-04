-- One row per run of the daily keep-alive job (/api/keepalive).
-- Writing a row is stronger "activity" than a read, and the table doubles as
-- a log of when the job actually ran. The job deletes rows older than 30 days.

create table public.keepalive_runs (
  id     bigint generated always as identity primary key,
  ran_at timestamptz not null default now()
);

alter table public.keepalive_runs enable row level security;

grant select, insert, delete on public.keepalive_runs to service_role;
