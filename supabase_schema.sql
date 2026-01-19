-- Create a table for public profiles (optional, but good practice)
create table public.profiles (
  id uuid references auth.users not null primary key,
  updated_at timestamp with time zone,
  username text,
  full_name text,
  avatar_url text,
  website text,

  constraint username_length check (char_length(username) >= 3)
);

alter table public.profiles enable row level security;

create policy "Public profiles are viewable by everyone."
  on profiles for select
  using ( true );

create policy "Users can insert their own profile."
  on profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update own profile."
  on profiles for update
  using ( auth.uid() = id );

-- Create a table for fuel logs
create table public.fuel_logs (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  date date not null,
  liters numeric not null,
  price_per_liter numeric,
  total_cost numeric,
  odometer numeric not null,
  notes text
);

alter table public.fuel_logs enable row level security;

create policy "Individuals can view their own fuel logs."
  on fuel_logs for select
  using ( auth.uid() = user_id );

create policy "Individuals can create their own fuel logs."
  on fuel_logs for insert
  with check ( auth.uid() = user_id );

create policy "Individuals can update their own fuel logs."
  on fuel_logs for update
  using ( auth.uid() = user_id );

create policy "Individuals can delete their own fuel logs."
  on fuel_logs for delete
  using ( auth.uid() = user_id );

-- Set up Realtime for fuel_logs
alter publication supabase_realtime add table fuel_logs;
