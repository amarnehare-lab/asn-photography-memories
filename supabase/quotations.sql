-- run after schema.sql
alter table clients add column whatsapp text;
create sequence quote_no;
create table quotes(id uuid primary key default gen_random_uuid(), number text unique not null default 'ASN-'||to_char(now() at time zone 'Asia/Kolkata','YYYY')||'-'||lpad(nextval('quote_no')::text,4,'0'), client_id uuid not null references clients, status text not null default 'draft' check(status in('draft','sent','accepted','converted')), quote_date date not null, valid_until date not null, data jsonb not null, total numeric(12,2) not null check(total>=0), advance numeric(12,2) not null default 0 check(advance>=0 and advance<=total), created_at timestamptz default now());
create table quote_shares(id uuid primary key default gen_random_uuid(), quote_id uuid not null references quotes on delete cascade, phone text not null, created_at timestamptz default now());
alter table quotes enable row level security; alter table quote_shares enable row level security;
revoke all on quotes,quote_shares from anon,authenticated;
grant select,insert,update on quotes to authenticated; grant select,insert on quote_shares to authenticated; grant usage on sequence quote_no to authenticated;
create policy admin_quotes on quotes for all to authenticated using(my_role()='admin') with check(my_role()='admin');
create policy admin_shares on quote_shares for all to authenticated using(my_role()='admin') with check(my_role()='admin');
-- one transaction: bookings + payment tracking
create function convert_quote(q uuid, advance_received boolean) returns void language plpgsql as $$
declare r quotes; e jsonb; b uuid; first uuid; d date;
begin
 select * into r from quotes where id=q and status='accepted' for update;
 if not found then raise exception 'Quotation must be accepted'; end if;
 for e in select * from jsonb_array_elements(r.data->'events') loop
  insert into bookings(client_id,title,event_date,venue,status) values(r.client_id,(e->>'type')||' ('||r.number||')',(e->>'date')::date,e->>'location','confirmed') returning id into b;
  if d is null or (e->>'date')::date<d then d:=(e->>'date')::date; first:=b; end if;
 end loop;
 if first is null then raise exception 'Add at least one event'; end if;
 if r.advance>0 then insert into payments(booking_id,amount,status,pay_date) values(first,r.advance,case when advance_received then 'received' else 'due' end,(now() at time zone 'Asia/Kolkata')::date); end if;
 if r.total>r.advance then insert into payments(booking_id,amount,status,pay_date) values(first,r.total-r.advance,'due',d); end if;
 update quotes set status='converted' where id=q;
end$$;
