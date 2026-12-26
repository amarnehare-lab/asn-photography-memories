-- Run this file in Supabase SQL Editor after supabase/schema.sql.
-- Adds a dedicated assignment record for each booking and team role.
create table if not exists booking_team_assignments (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references bookings(id) on delete cascade,
  team_member_id uuid not null references team_members(id) on delete cascade,
  job text not null check (job in (
    'Traditional Photographer',
    'Traditional Videographer',
    'Cinematographer',
    'Candid Photographer',
    'Reel Content Creator',
    'Assistant'
  )),
  created_at timestamptz not null default now(),
  unique (booking_id, team_member_id, job)
);
alter table booking_team_assignments enable row level security;
revoke all on booking_team_assignments from anon, authenticated;
grant select, insert, update, delete on booking_team_assignments to authenticated;
create policy booking_team_admin_all on booking_team_assignments
  for all to authenticated
  using (my_role() = 'admin')
  with check (my_role() = 'admin');
create index if not exists booking_team_assignments_booking_idx on booking_team_assignments(booking_id);
create index if not exists booking_team_assignments_member_idx on booking_team_assignments(team_member_id);
