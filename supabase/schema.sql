-- CLASSICALENDER Production PostgreSQL / Supabase Schema
-- 정규화된 공연·공연장·커뮤니티·제보·감사 로그 스키마 및 RLS 정책

create extension if not exists pg_trgm;

create table if not exists public.venues (
  id text primary key,
  name text not null,
  region text not null,
  official_url text,
  address text,
  created_at timestamptz not null default now()
);

create table if not exists public.concerts (
  id text primary key,
  kopis_id text unique,
  title text not null,
  concert_date date not null,
  concert_time text default '19:30',
  venue_id text references public.venues(id),
  venue_name text not null,
  hall_name text,
  city text not null default '전국',
  performer_type text not null default '클래식',
  performers text[] not null default '{}',
  composers text[] not null default '{}',
  pieces text[] not null default '{}',
  price text,
  ticket_url text,
  image_url text,
  description text,
  status text not null default '공연예정',
  source text not null default 'KOPIS 전산망 공식 수집',
  updated_at timestamptz not null default now()
);

create index if not exists idx_concerts_date on public.concerts (concert_date asc);
create index if not exists idx_concerts_venue_trgm on public.concerts using gin (venue_name gin_trgm_ops);
create index if not exists idx_concerts_title_trgm on public.concerts using gin (title gin_trgm_ops);

create table if not exists public.community_posts (
  id text primary key,
  title text not null check (char_length(title) between 1 and 150),
  category text not null check (category in ('클래식 수다', '관람 후기')),
  concert_id text,
  concert_title text,
  rating smallint check (rating is null or (rating between 1 and 5)),
  author text not null default '클래식 메이트' check (char_length(author) <= 40),
  content text not null check (char_length(content) between 1 and 4000),
  author_ip text,
  created_at_kst text,
  likes integer not null default 0,
  views integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.community_comments (
  id text primary key,
  post_id text not null references public.community_posts(id) on delete cascade,
  author text not null default '클래식 청중' check (char_length(author) <= 40),
  content text not null check (char_length(content) between 1 and 1000),
  author_ip text,
  created_at_kst text,
  created_at timestamptz not null default now()
);

create table if not exists public.concert_tips (
  id text primary key,
  tip_type text not null check (tip_type in ('tip', 'inquiry')),
  title text not null check (char_length(title) between 1 and 150),
  concert_date text,
  concert_time text,
  venue text,
  performers text[] not null default '{}',
  ticket_url text,
  note text,
  status text not null default 'pending',
  created_at_kst text,
  created_at timestamptz not null default now()
);

create table if not exists public.blocked_ips (
  ip text primary key,
  reason text not null,
  blocked_at timestamptz not null default now()
);

create table if not exists public.admin_audit_logs (
  id bigserial primary key,
  action text not null,
  target_id text,
  actor text not null default 'admin',
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- Row Level Security (RLS)
alter table public.concerts enable row level security;
alter table public.community_posts enable row level security;
alter table public.community_comments enable row level security;
alter table public.concert_tips enable row level security;
alter table public.blocked_ips enable row level security;
alter table public.admin_audit_logs enable row level security;

create policy "Public read concerts" on public.concerts for select using (true);
create policy "Public read posts" on public.community_posts for select using (true);
create policy "Public insert posts" on public.community_posts for insert with check (true);
create policy "Public read comments" on public.community_comments for select using (true);
create policy "Public insert comments" on public.community_comments for insert with check (true);
create policy "Public insert tips" on public.concert_tips for insert with check (true);
