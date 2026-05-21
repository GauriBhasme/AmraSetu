create extension if not exists "pgcrypto";

do $$ begin
  create type public.user_role as enum ('guest', 'user', 'verified_user', 'admin');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.complaint_priority as enum ('low', 'medium', 'high', 'urgent');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.complaint_status as enum ('open', 'in_progress', 'resolved', 'closed', 'reopened');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.notification_type as enum ('info', 'warning', 'error', 'success');
exception when duplicate_object then null;
end $$;

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique,
  full_name text not null default '',
  phone_number text not null default '',
  avatar_url text,
  language_preference varchar(5) not null default 'en' check (language_preference in ('en', 'hi', 'mr')),
  is_anonymous boolean not null default false,
  is_verified boolean not null default false,
  role public.user_role not null default 'guest',
  bio text,
  address text,
  city varchar(100),
  state varchar(100),
  pincode varchar(10),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.departments (
  id uuid primary key default gen_random_uuid(),
  name varchar(255) not null unique,
  description text,
  contact_email text,
  contact_phone text,
  website text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.offices (
  id uuid primary key default gen_random_uuid(),
  department_id uuid not null references public.departments(id) on delete cascade,
  name varchar(255) not null,
  address text not null,
  city varchar(100),
  state varchar(100),
  pincode varchar(10),
  contact_email text,
  contact_phone text,
  latitude numeric(10, 8),
  longitude numeric(11, 8),
  working_hours_start time not null default '09:00:00',
  working_hours_end time not null default '17:00:00',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint offices_department_name_unique unique (department_id, name)
);

create table if not exists public.complaints (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  department_id uuid not null references public.departments(id) on delete restrict,
  title varchar(255) not null,
  description text not null,
  category varchar(100),
  priority public.complaint_priority not null default 'medium',
  status public.complaint_status not null default 'open',
  attachment_urls text[] not null default '{}',
  location_latitude numeric(10, 8),
  location_longitude numeric(11, 8),
  address text,
  complaint_number varchar(50) unique,
  resolution_date timestamptz,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.schemes (
  id uuid primary key default gen_random_uuid(),
  title varchar(255) not null,
  description text not null,
  department_id uuid references public.departments(id) on delete set null,
  category varchar(100),
  eligibility_criteria text,
  benefits text,
  application_deadline date,
  official_website text,
  contact_email text,
  contact_phone text,
  documents_required text,
  is_active boolean not null default true,
  priority_order integer not null default 0,
  search_vector tsvector generated always as (
    to_tsvector('english', coalesce(title, '') || ' ' || coalesce(description, '') || ' ' || coalesce(category, ''))
  ) stored,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  title varchar(255) not null,
  message text not null,
  type public.notification_type not null default 'info',
  complaint_id uuid references public.complaints(id) on delete cascade,
  is_read boolean not null default false,
  action_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  complaint_id uuid references public.complaints(id) on delete cascade,
  rating integer check (rating between 1 and 5),
  comment text,
  is_anonymous boolean not null default false,
  feedback_type varchar(50) not null default 'general' check (feedback_type in ('general', 'complaint_resolution', 'service_quality')),
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists users_email_idx on public.users(email);
create index if not exists users_role_idx on public.users(role);
create index if not exists offices_department_idx on public.offices(department_id);
create index if not exists complaints_user_idx on public.complaints(user_id);
create index if not exists complaints_department_idx on public.complaints(department_id);
create index if not exists complaints_status_idx on public.complaints(status);
create index if not exists complaints_created_at_idx on public.complaints(created_at desc);
create index if not exists schemes_department_idx on public.schemes(department_id);
create index if not exists schemes_active_idx on public.schemes(is_active);
create index if not exists schemes_search_idx on public.schemes using gin(search_vector);
create index if not exists notifications_user_idx on public.notifications(user_id);
create index if not exists notifications_unread_idx on public.notifications(user_id, is_read);
create index if not exists feedback_user_idx on public.feedback(user_id);
create index if not exists feedback_complaint_idx on public.feedback(complaint_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.current_user_role()
returns public.user_role
language sql
security definer
set search_path = public
stable
as $$
  select coalesce((select role from public.users where id = auth.uid()), 'guest'::public.user_role);
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.users (id, email, full_name, phone_number, is_anonymous, is_verified, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', ''),
    coalesce(new.raw_user_meta_data->>'phone_number', ''),
    coalesce((new.raw_app_meta_data->>'provider') = 'anonymous', false),
    new.email_confirmed_at is not null,
    case
      when coalesce((new.raw_app_meta_data->>'provider') = 'anonymous', false) then 'guest'::public.user_role
      else 'user'::public.user_role
    end
  )
  on conflict (id) do update set
    email = excluded.email,
    full_name = coalesce(nullif(excluded.full_name, ''), public.users.full_name),
    phone_number = coalesce(nullif(excluded.phone_number, ''), public.users.phone_number),
    updated_at = now();

  return new;
end;
$$;

create or replace function public.set_complaint_number()
returns trigger
language plpgsql
as $$
begin
  if new.complaint_number is null then
    new.complaint_number := 'COMP-' || to_char(now(), 'YYYY') || '-' || upper(substr(replace(new.id::text, '-', ''), 1, 8));
  end if;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

drop trigger if exists set_users_updated_at on public.users;
create trigger set_users_updated_at before update on public.users for each row execute function public.set_updated_at();

drop trigger if exists set_departments_updated_at on public.departments;
create trigger set_departments_updated_at before update on public.departments for each row execute function public.set_updated_at();

drop trigger if exists set_offices_updated_at on public.offices;
create trigger set_offices_updated_at before update on public.offices for each row execute function public.set_updated_at();

drop trigger if exists set_complaints_updated_at on public.complaints;
create trigger set_complaints_updated_at before update on public.complaints for each row execute function public.set_updated_at();

drop trigger if exists set_complaints_number on public.complaints;
create trigger set_complaints_number before insert on public.complaints for each row execute function public.set_complaint_number();

drop trigger if exists set_schemes_updated_at on public.schemes;
create trigger set_schemes_updated_at before update on public.schemes for each row execute function public.set_updated_at();

drop trigger if exists set_feedback_updated_at on public.feedback;
create trigger set_feedback_updated_at before update on public.feedback for each row execute function public.set_updated_at();

alter table public.users enable row level security;
alter table public.departments enable row level security;
alter table public.offices enable row level security;
alter table public.complaints enable row level security;
alter table public.schemes enable row level security;
alter table public.notifications enable row level security;
alter table public.feedback enable row level security;

drop policy if exists "users_select_own_or_admin" on public.users;
create policy "users_select_own_or_admin" on public.users
  for select using (id = auth.uid() or public.current_user_role() = 'admin');

drop policy if exists "users_update_own_or_admin" on public.users;
create policy "users_update_own_or_admin" on public.users
  for update using (id = auth.uid() or public.current_user_role() = 'admin')
  with check (id = auth.uid() or public.current_user_role() = 'admin');

drop policy if exists "public_read_departments" on public.departments;
create policy "public_read_departments" on public.departments for select using (true);

drop policy if exists "admin_write_departments" on public.departments;
create policy "admin_write_departments" on public.departments for all
  using (public.current_user_role() = 'admin')
  with check (public.current_user_role() = 'admin');

drop policy if exists "public_read_offices" on public.offices;
create policy "public_read_offices" on public.offices for select using (true);

drop policy if exists "admin_write_offices" on public.offices;
create policy "admin_write_offices" on public.offices for all
  using (public.current_user_role() = 'admin')
  with check (public.current_user_role() = 'admin');

drop policy if exists "complaints_select_own_or_admin" on public.complaints;
create policy "complaints_select_own_or_admin" on public.complaints
  for select using (user_id = auth.uid() or public.current_user_role() = 'admin');

drop policy if exists "complaints_insert_own" on public.complaints;
create policy "complaints_insert_own" on public.complaints
  for insert with check (user_id = auth.uid());

drop policy if exists "complaints_update_own_or_admin" on public.complaints;
create policy "complaints_update_own_or_admin" on public.complaints
  for update using (user_id = auth.uid() or public.current_user_role() = 'admin')
  with check (user_id = auth.uid() or public.current_user_role() = 'admin');

drop policy if exists "public_read_active_schemes" on public.schemes;
create policy "public_read_active_schemes" on public.schemes for select using (is_active = true);

drop policy if exists "admin_write_schemes" on public.schemes;
create policy "admin_write_schemes" on public.schemes for all
  using (public.current_user_role() = 'admin')
  with check (public.current_user_role() = 'admin');

drop policy if exists "notifications_select_own" on public.notifications;
create policy "notifications_select_own" on public.notifications for select using (user_id = auth.uid());

drop policy if exists "notifications_update_own" on public.notifications;
create policy "notifications_update_own" on public.notifications
  for update using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "feedback_insert_own" on public.feedback;
create policy "feedback_insert_own" on public.feedback for insert with check (user_id = auth.uid());

drop policy if exists "feedback_select_visible" on public.feedback;
create policy "feedback_select_visible" on public.feedback
  for select using (user_id = auth.uid() or is_anonymous = false or public.current_user_role() = 'admin');

drop policy if exists "feedback_update_own_or_admin" on public.feedback;
create policy "feedback_update_own_or_admin" on public.feedback
  for update using (user_id = auth.uid() or public.current_user_role() = 'admin')
  with check (user_id = auth.uid() or public.current_user_role() = 'admin');
