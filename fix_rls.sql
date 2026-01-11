-- Enable Row Level Security (good practice, though enabled by default on new tables)
alter table projects enable row level security;

-- Create a policy that allows anyone (anon key) to READ data
create policy "Public projects are viewable by everyone"
on projects for select
to anon
using ( true );
