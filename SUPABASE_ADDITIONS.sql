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
