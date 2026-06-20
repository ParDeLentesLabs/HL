-- Supabase Free schema for Half-Life Mod Database Hub

create table if not exists content (
  id serial primary key,
  title text not null,
  slug text not null unique,
  description text not null,
  category text not null,
  subcategory text,
  image_url text,
  gallery_images text[],
  author text,
  version text,
  game text,
  installation_guide text,
  download_url text,
  created_at timestamptz default now(),
  views integer default 0,
  downloads integer default 0
);

create table if not exists visits (
  id serial primary key,
  page text not null,
  content_id integer references content(id) on delete set null,
  visited_at timestamptz default now(),
  country text,
  ip_hash text
);

create table if not exists downloads (
  id serial primary key,
  content_id integer references content(id) on delete cascade,
  downloaded_at timestamptz default now(),
  referer text,
  ip_hash text
);
