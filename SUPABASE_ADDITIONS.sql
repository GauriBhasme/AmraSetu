-- Supabase Database Additions (Reviews Table Only)

-- Create reviews table
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  place text not null,
  rating integer not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Enable RLS (Row Level Security)
alter table public.reviews enable row level security;

-- Reviews Policies
drop policy if exists "public_read_reviews" on public.reviews;
create policy "public_read_reviews" on public.reviews
  for select using (true);

drop policy if exists "user_insert_reviews" on public.reviews;
create policy "user_insert_reviews" on public.reviews
  for insert with check (user_id = auth.uid());

drop policy if exists "user_update_reviews" on public.reviews;
create policy "user_update_reviews" on public.reviews
  for update using (user_id = auth.uid() or public.current_user_role() = 'admin')
  with check (user_id = auth.uid() or public.current_user_role() = 'admin');

-- Create trigger to update 'updated_at' automatically
drop trigger if exists set_reviews_updated_at on public.reviews;
create trigger set_reviews_updated_at before update on public.reviews for each row execute function public.set_updated_at();

-- =========================================================================
-- TRANSPORTATION FEATURES
-- =========================================================================

-- Create transport_routes table
create table if not exists public.transport_routes (
  id uuid primary key default gen_random_uuid(),
  from_location varchar(255) not null,
  to_location varchar(255) not null,
  transport_type varchar(50) not null, -- 'Auto', 'Shared Auto', 'City Bus', 'Cab', 'Walking'
  estimated_time integer not null, -- in minutes
  estimated_cost_min integer not null,
  estimated_cost_max integer not null,
  distance numeric(10, 2) not null, -- in km
  availability varchar(100) not null default 'Frequent',
  verified boolean not null default true,
  popularity_score numeric(3, 1) default 4.0,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.transport_routes enable row level security;

-- Read policy for anyone (public)
drop policy if exists "public_read_transport_routes" on public.transport_routes;
create policy "public_read_transport_routes" on public.transport_routes
  for select using (true);

-- Insert seed data for common Amravati routes
insert into public.transport_routes (from_location, to_location, transport_type, estimated_time, estimated_cost_min, estimated_cost_max, distance, availability, verified, popularity_score) values
('Rajapeth', 'Rajkamal', 'Auto', 15, 120, 150, 4.2, 'High Availability', true, 4.5),
('Rajapeth', 'Rajkamal', 'Shared Auto', 20, 20, 25, 4.2, 'Every 5 mins', true, 4.8),
('Rajapeth', 'Rajkamal', 'City Bus', 25, 15, 20, 4.2, 'Every 15 mins', true, 4.2),
('Rajapeth', 'Rajkamal', 'Cab', 12, 180, 220, 4.2, 'Available on call', true, 3.9),
('Rajapeth', 'Rajkamal', 'Walking', 50, 0, 0, 4.2, 'Always', true, 3.0),

('Amravati Railway Station', 'Rajkamal', 'Auto', 10, 80, 100, 2.5, 'At Station Exit', true, 4.7),
('Amravati Railway Station', 'Rajkamal', 'Shared Auto', 15, 15, 20, 2.5, 'Frequent', true, 4.6),
('Amravati Railway Station', 'Rajkamal', 'City Bus', 18, 10, 15, 2.5, 'Every 20 mins', true, 4.0),
('Amravati Railway Station', 'Rajkamal', 'Cab', 8, 120, 150, 2.5, 'Uber/Ola', true, 3.8),
('Amravati Railway Station', 'Rajkamal', 'Walking', 30, 0, 0, 2.5, 'Always', true, 3.2),

('Badnera Railway Station', 'Rajapeth', 'Auto', 25, 200, 250, 9.5, 'At Station Exit', true, 4.6),
('Badnera Railway Station', 'Rajapeth', 'Shared Auto', 30, 30, 40, 9.5, 'Every 2 mins', true, 4.9),
('Badnera Railway Station', 'Rajapeth', 'City Bus', 35, 20, 25, 9.5, 'Every 10 mins', true, 4.5),
('Badnera Railway Station', 'Rajapeth', 'Cab', 20, 300, 350, 9.5, 'Ola/Uber/Local', true, 4.1),

('Panchavati Square', 'Irwin Hospital', 'Auto', 12, 90, 120, 3.1, 'At Square', true, 4.4),
('Panchavati Square', 'Irwin Hospital', 'Shared Auto', 18, 15, 20, 3.1, 'Frequent', true, 4.3),
('Panchavati Square', 'Irwin Hospital', 'City Bus', 20, 10, 12, 3.1, 'Every 15 mins', true, 4.1),
('Panchavati Square', 'Irwin Hospital', 'Walking', 38, 0, 0, 3.1, 'Always', true, 3.0);
