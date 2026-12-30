alter table quote_requests add column if not exists status text not null default 'new';
alter table quote_requests add column if not exists payment_notes text not null default '';

create table if not exists lead_sales (
  id text primary key,
  quote_id text not null references quote_requests(id),
  business_name text not null,
  amount_kes integer not null,
  payment_ref text not null default '',
  notes text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists lead_sales_quote_id_idx on lead_sales (quote_id, created_at desc);
create index if not exists quote_requests_status_idx on quote_requests (status, created_at desc);
