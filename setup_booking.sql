-- Create appointments table
create table appointments (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  email text not null,
  phone text,
  date timestamp with time zone not null,
  message text
);

-- Enable RLS
alter table appointments enable row level security;

-- Policy: Allow anyone to insert (make a booking)
create policy "Anyone can create an appointment"
on appointments for insert
to anon
with check (true);

-- Policy: Only authenticated users (admins) can view appointments
create policy "Authenticated users can view appointments"
on appointments for select
to authenticated
using (true);

-- Policy: Only authenticated users can delete/update (optional, for admin management)
create policy "Authenticated users can update appointments"
on appointments for update
to authenticated
using (true);
