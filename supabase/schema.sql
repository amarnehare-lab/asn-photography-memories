create table profiles(id uuid primary key references auth.users on delete cascade, role text not null default 'pending' check(role in('pending','staff','admin')));
create function handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$begin insert into profiles(id) values(new.id);return new;end$$;
create trigger on_auth_user after insert on auth.users for each row execute function handle_new_user();
insert into profiles(id) select id from auth.users on conflict do nothing;
create function my_role() returns text language sql stable security definer set search_path=public as $$select role from profiles where id=auth.uid()$$;

create table clients(id uuid primary key default gen_random_uuid(), name text not null, phone text not null, email text, created_at timestamptz default now());
create table enquiries(id uuid primary key default gen_random_uuid(), name text not null check(length(name)<=100), phone text not null check(length(phone)<=20), event_date date, venue text check(length(venue)<=200), message text check(length(message)<=2000), status text not null default 'new' check(status in('new','contacted','closed')), created_at timestamptz default now());
create table bookings(id uuid primary key default gen_random_uuid(), client_id uuid not null references clients, title text not null, event_date date not null, venue text, status text not null default 'tentative' check(status in('tentative','confirmed','completed','cancelled')), created_at timestamptz default now());
create table quotations(id uuid primary key default gen_random_uuid(), client_id uuid not null references clients, details text not null, amount numeric(12,2) not null check(amount>0), created_at timestamptz default now());
create table payments(id uuid primary key default gen_random_uuid(), booking_id uuid not null references bookings, amount numeric(12,2) not null check(amount>0), status text not null check(status in('due','received')), pay_date date not null);
create table expenses(id uuid primary key default gen_random_uuid(), label text not null, amount numeric(12,2) not null check(amount>0), spent_on date not null);
create table team_members(id uuid primary key default gen_random_uuid(), name text not null, job text not null, phone text);

do $$declare t text; begin
 foreach t in array array['profiles','clients','enquiries','bookings','quotations','payments','expenses','team_members'] loop
  execute format('alter table %I enable row level security',t);
  execute format('revoke all on %I from anon, authenticated',t);
  execute format('grant select,insert,update,delete on %I to authenticated',t);
  if t<>'profiles' then execute format('create policy admin_all on %I for all to authenticated using(my_role()=''admin'') with check(my_role()=''admin'')',t); end if;
 end loop;
 foreach t in array array['clients','enquiries','bookings'] loop
  execute format('create policy staff_read on %I for select to authenticated using(my_role()=''staff'')',t);
  execute format('create policy staff_add on %I for insert to authenticated with check(my_role()=''staff'')',t);
 end loop;
end$$;
revoke insert,update,delete on profiles from authenticated;
create policy own_profile on profiles for select to authenticated using(id=auth.uid());
create policy staff_read on team_members for select to authenticated using(my_role()='staff');
grant insert(name,phone,event_date,venue,message) on enquiries to anon;
create policy website_enquiry on enquiries for insert to anon with check(status='new');

create view finance_monthly with (security_invoker=on) as
 select to_char(d,'YYYY-MM') as month, sum(i) as income, sum(e) as expense, sum(p) as pending from(
  select pay_date d, case when status='received' then amount else 0 end i, 0 e, case when status='due' then amount else 0 end p from payments
  union all select spent_on,0,amount,0 from expenses) x group by 1;
revoke all on finance_monthly from anon, authenticated;
grant select on finance_monthly to authenticated;
