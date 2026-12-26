# Admin setup
1. Create a project at supabase.com.
2. SQL Editor: run supabase/schema.sql once.
3. Authentication: turn off new user sign-ups, then add your user (email and password).
4. SQL Editor, with your email:
   update profiles set role='admin' where id=(select id from auth.users where email='YOU@EXAMPLE.COM');
   For staff accounts use role='staff'.
5. Copy .env.example to .env.local; fill in the project URL and anon (or publishable) key. Never use the service_role key.
6. npm install, npm run dev, open http://localhost:3000/admin/login
7. On your host, add the same two environment variables.

## Files
New: supabase/schema.sql, middleware.ts, lib/supabase/server.ts, lib/forms.ts, app/admin/actions.ts,
app/admin/login/page.tsx, app/admin/(panel)/layout.tsx, app/admin/(panel)/page.tsx,
app/admin/(panel)/new/[type]/page.tsx, .env.example
Changed: components/Nav.tsx (hidden on /admin), app/api/enquiries/route.ts (saves leads), package.json

## Shooting team assignments
Run `supabase/team-assignments.sql` after `supabase/schema.sql`. Add team members from Admin → Add Team Member, then open Admin → Shooting Team to assign crew to bookings.
