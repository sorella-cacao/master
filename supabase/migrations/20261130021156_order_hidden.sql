alter table public.orders add column hidden boolean not null default false;
comment on column public.orders.hidden is 'Slid to Hide on Orders: left out of what to make until shown again.';
