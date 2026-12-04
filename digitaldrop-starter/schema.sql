-- PostgreSQL starting schema. Apply only after choosing and configuring a database.
-- Keep all queries scoped to the authenticated Whop company/installation.

create table if not exists merchants (
  id uuid primary key default gen_random_uuid(),
  whop_company_id text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  merchant_id uuid not null references merchants(id) on delete cascade,
  name text not null,
  description text not null default '',
  price_cents integer not null check (price_cents >= 0),
  currency text not null default 'usd',
  cover_storage_key text,
  file_storage_key text,
  file_name text,
  created_at timestamptz not null default now()
);

create table if not exists purchases (
  id uuid primary key default gen_random_uuid(),
  merchant_id uuid not null references merchants(id) on delete cascade,
  product_id uuid not null references products(id) on delete restrict,
  whop_payment_id text not null unique,
  buyer_email text,
  payment_status text not null,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists products_merchant_id_idx on products(merchant_id);
create index if not exists purchases_merchant_id_idx on purchases(merchant_id);
create index if not exists purchases_product_id_idx on purchases(product_id);
