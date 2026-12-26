create table event_forms(id uuid primary key default gen_random_uuid(), bride text not null, groom text not null, bride_phone text not null, groom_phone text not null, bride_dob date, groom_dob date, wedding_date date not null, data jsonb not null check(pg_column_size(data)<30000), created_at timestamptz default now());
alter table event_forms enable row level security;
revoke all on event_forms from anon, authenticated;
grant insert(bride,groom,bride_phone,groom_phone,bride_dob,groom_dob,wedding_date,data) on event_forms to anon;
grant select,delete on event_forms to authenticated;
create policy form_submit on event_forms for insert to anon with check(true);
create policy team_read on event_forms for select to authenticated using(my_role() in('admin','staff'));
create policy admin_delete on event_forms for delete to authenticated using(my_role()='admin');
