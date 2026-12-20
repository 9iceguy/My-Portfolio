create table if not exists public.site_content (
  id integer primary key,
  name text not null default 'Olu-Dada Daniel Okotoni',
  title text not null default 'Full-stack Developer',
  subtitle text not null default 'Software developer',
  bio text,
  email text,
  github text,
  twitter text,
  linkedin text,
  accent text default '#5bc4d4',
  nav text[] default array['About','Projects','Articles','Learning'],
  learning_skills text[] default array['React','Python','TypeScript','Supabase','Systems'],
  opportunity_title text default 'Open to opportunities',
  opportunity_text text default 'Engineering, software, and collaborative problem-solving.'
);

alter table public.site_content add column if not exists learning_skills text[] default array['React','Python','TypeScript','Supabase','Systems'];
alter table public.site_content add column if not exists opportunity_title text default 'Open to opportunities';
alter table public.site_content add column if not exists opportunity_text text default 'Engineering, software, and collaborative problem-solving.';

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  language text,
  url text,
  homepage text,
  preview_image text,
  github_url text,
  drive_url text,
  project_type text default 'software',
  collaborators text[] default array[]::text[],
  stars integer default 0,
  sort_order integer default 0,
  published boolean default true,
  created_at timestamptz default now()
);

alter table public.projects add column if not exists github_url text;
alter table public.projects add column if not exists drive_url text;
alter table public.projects add column if not exists preview_image text;
alter table public.projects add column if not exists project_type text default 'software';
alter table public.projects add column if not exists collaborators text[] default array[]::text[];

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  summary text,
  body text,
  published boolean default false,
  created_at timestamptz default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  body text not null,
  created_at timestamptz default now()
);

create table if not exists public.analytics (
  id uuid primary key default gen_random_uuid(),
  path text,
  event text,
  created_at timestamptz default now()
);

alter table public.site_content enable row level security;
alter table public.projects enable row level security;
alter table public.posts enable row level security;
alter table public.messages enable row level security;
alter table public.analytics enable row level security;

grant usage on schema public to anon, authenticated;
grant select on public.site_content, public.projects, public.posts to anon, authenticated;
grant insert on public.messages, public.analytics to anon, authenticated;
grant all on public.projects, public.posts, public.site_content to authenticated;
grant select on public.messages to authenticated;

drop policy if exists "Public can read site content" on public.site_content;
drop policy if exists "Authenticated users can manage site content" on public.site_content;
drop policy if exists "Public can read published projects" on public.projects;
drop policy if exists "Authenticated users can manage projects" on public.projects;
drop policy if exists "Public can read published posts" on public.posts;
drop policy if exists "Authenticated users can manage posts" on public.posts;
drop policy if exists "Anyone can send messages" on public.messages;
drop policy if exists "Authenticated users can read messages" on public.messages;
drop policy if exists "Anyone can record analytics" on public.analytics;
drop policy if exists "Authenticated users can read analytics" on public.analytics;

create policy "Public can read site content" on public.site_content for select using (true);
create policy "Authenticated users can manage site content" on public.site_content for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Public can read published projects" on public.projects for select using (published = true);
create policy "Authenticated users can manage projects" on public.projects for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Public can read published posts" on public.posts for select using (published = true);
create policy "Authenticated users can manage posts" on public.posts for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Anyone can send messages" on public.messages for insert with check (true);
create policy "Authenticated users can read messages" on public.messages for select using (auth.role() = 'authenticated');
create policy "Anyone can record analytics" on public.analytics for insert with check (true);
create policy "Authenticated users can read analytics" on public.analytics for select using (auth.role() = 'authenticated');

insert into public.site_content (id)
values (1)
on conflict (id) do nothing;
