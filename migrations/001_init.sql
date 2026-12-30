create table if not exists providers (
  id text primary key,
  slug text unique not null,
  name text not null,
  aliases text[] not null default '{}',
  county text not null,
  town text not null,
  address text not null default '',
  counties_served text[] not null default '{}',
  phone text,
  whatsapp text,
  website text not null default '',
  epra_verified boolean not null default false,
  epra_classes text[] not null default '{}',
  epra_numbers text[] not null default '{}',
  services text[] not null default '{}',
  specialties text[] not null default '{}',
  summary text not null default '',
  featured boolean not null default false,
  source text not null default '',
  status text not null default 'published',
  created_at timestamptz not null default now()
);

create table if not exists quote_requests (
  id text primary key,
  name text not null,
  phone text not null,
  county text not null,
  town text not null,
  need text not null,
  budget_kes integer,
  notes text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists listing_requests (
  id text primary key,
  business_name text not null,
  county text not null,
  town text not null,
  services text[] not null default '{}',
  epra_class text not null default '',
  epra_number text not null default '',
  phone text not null,
  website text not null default '',
  notes text not null default '',
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

create table if not exists form_events (
  id bigserial primary key,
  kind text not null,
  phone text not null,
  created_at timestamptz not null default now()
);

create table if not exists app_secrets (
  name text primary key,
  value text not null
);

create index if not exists quote_requests_created_at_idx on quote_requests (created_at desc);
create index if not exists listing_requests_status_idx on listing_requests (status, created_at desc);
create index if not exists form_events_phone_idx on form_events (kind, phone, created_at desc);
