create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  ref text unique not null,
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  business text,
  plan text not null,
  currency text,
  price_shown text,
  call_date date not null,
  call_time text not null,
  timezone text,
  message text,
  status text not null default 'new' check (status in ('new','confirmed','done','cancelled')),
  email_sent boolean not null default false,
  source text
);
create index if not exists bookings_created_at_idx on public.bookings (created_at desc);
alter table public.bookings enable row level security;
