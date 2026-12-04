create table public.label_prints (
  id uuid primary key default gen_random_uuid(),
  label_id uuid not null references public.labels(id) on delete cascade,
  week date not null,
  copies integer not null check (copies > 0),
  printed_at timestamptz not null default now()
);
comment on table public.label_prints is 'Labels sent to the printer for a week''s "Convert to labels", taken off what''s left to print for that week.';
create index label_prints_week_idx on public.label_prints (week, label_id);
alter table public.label_prints enable row level security;
create policy "Admins manage label prints" on public.label_prints for all to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
