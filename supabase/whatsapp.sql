-- run after schema.sql and event-forms.sql
alter table clients add column birthday date, add column partner_name text, add column partner_phone text, add column partner_birthday date, add column wedding_date date, add column wa_consent boolean not null default false;
create table wish_settings(kind text primary key check(kind in('birthday','anniversary')), enabled boolean not null default false, send_time time not null default '10:00', template_name text not null, language text not null default 'en', message text not null, poster_url text);
insert into wish_settings(kind,template_name,message) values('birthday','asn_birthday','Wishing you a joyful year ahead.'),('anniversary','asn_anniversary','Wishing you many more beautiful years together.');
create table wish_log(id uuid primary key default gen_random_uuid(), client_id uuid not null references clients on delete cascade, kind text not null, person text not null, phone text not null, year int not null, status text not null default 'sending', error text, wa_id text, created_at timestamptz default now(), unique(client_id,kind,phone,year));
alter table wish_settings enable row level security; alter table wish_log enable row level security;
revoke all on wish_settings, wish_log from anon, authenticated;
grant select,update on wish_settings to authenticated; grant select,delete on wish_log to authenticated;
create policy admin_settings on wish_settings for all to authenticated using(my_role()='admin') with check(my_role()='admin');
create policy admin_log on wish_log for all to authenticated using(my_role()='admin');
grant select,insert,update,delete on clients, wish_settings, wish_log to service_role;
insert into storage.buckets(id,name,public) values('posters','posters',true);
create policy admin_posters on storage.objects for insert to authenticated with check(bucket_id='posters' and public.my_role()='admin');
-- website form submissions appear in the CRM; consent stays OFF until the admin verifies it
create function form_to_client() returns trigger language plpgsql security definer set search_path=public as $$begin
 if not exists(select 1 from clients where phone=new.bride_phone) then
  insert into clients(name,phone,birthday,partner_name,partner_phone,partner_birthday,wedding_date) values(new.bride,new.bride_phone,new.bride_dob,new.groom,new.groom_phone,new.groom_dob,new.wedding_date);
 end if; return new; end$$;
create trigger form_client after insert on event_forms for each row execute function form_to_client();
