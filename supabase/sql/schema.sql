-- profiles
create table profiles (
  id uuid references auth.users(id) primary key,
  handle text not null,
  bio text,
  contact text,
  role text default 'user',
  created_at timestamptz default now()
);

-- posts
create table posts (
  id uuid primary key default gen_random_uuid(),
  owner uuid references profiles(id),
  title text,
  amount numeric not null,
  split_percentage integer not null,
  markup numeric,
  expires_at timestamptz not null,
  published boolean default true,
  free_text text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- favorites
create table favorites (
  id serial primary key,
  user_id uuid references profiles(id),
  target_type text not null,
  target_id text not null,
  created_at timestamptz default now()
);

-- reports
create table reports (
  id serial primary key,
  reporter uuid references profiles(id),
  target_type text not null,
  target_id text not null,
  reason text,
  created_at timestamptz default now()
);

-- ads
create table ads (
  id serial primary key,
  area text not null,
  tag text,
  updated_at timestamptz default now()
);
