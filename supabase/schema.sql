-- =============================================
-- Island.select — Schéma base de données
-- À coller dans : Supabase > SQL Editor > New query
-- =============================================

-- Notes
create table if not exists notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade not null,
  content text not null,
  created_at timestamptz default now()
);
alter table notes enable row level security;
create policy "notes_own" on notes for all using (auth.uid() = user_id);

-- Tâches
create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade not null,
  title text not null,
  done boolean default false,
  created_at timestamptz default now()
);
alter table tasks enable row level security;
create policy "tasks_own" on tasks for all using (auth.uid() = user_id);

-- Liens
create table if not exists links (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade not null,
  url text not null,
  title text,
  created_at timestamptz default now()
);
alter table links enable row level security;
create policy "links_own" on links for all using (auth.uid() = user_id);

-- Messages (préparation — activé plus tard)
create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  from_user_id uuid references auth.users on delete cascade not null,
  to_user_id uuid references auth.users on delete cascade,
  site_slug text,
  content text not null,
  read boolean default false,
  created_at timestamptz default now()
);
alter table messages enable row level security;
create policy "messages_read" on messages
  for select using (auth.uid() = from_user_id or auth.uid() = to_user_id);
create policy "messages_send" on messages
  for insert with check (auth.uid() = from_user_id);
