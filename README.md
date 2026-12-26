# ASN Photography Memories
Run: npm install, then npm run dev.
Media: public/media/hero.mp4, about.jpg, stories/<slug>.jpg and <slug>-1..4.jpg, films/1..3.jpg and .mp4, team/1..3.jpg
Text: lib/content.ts. Leads: app/api/enquiries/route.ts (not stored yet).
Also: public/media/hero.jpg (video poster) and work/1..6.jpg


## ASN Shooting Team Assignments
1. Run `supabase/team-assignments.sql` in the Supabase SQL Editor after the main `supabase/schema.sql`.
2. In Admin, add team members using the exact role names: Traditional Photographer, Traditional Videographer, Cinematographer, Candid Photographer, Reel Content Creator, or Assistant.
3. Open Admin → Shooting Team to assign one or more team members to each upcoming or confirmed booking.
4. This is an internal ASN team feature, not a multi-photographer SaaS feature.

The homepage footer includes the credit: “Designed & Developed by ASN Media Nagpur”. The supplied ASN hero video is installed at `public/media/hero.mp4` and is used automatically by the homepage hero. To replace it later, overwrite this file or set `NEXT_PUBLIC_HERO_VIDEO_URL`.


## Netlify deployment
- Connect this project repository to Netlify (recommended) or deploy using Netlify CLI; do not drag-and-drop the ZIP as a static site.
- The included `netlify.toml` configures the Next.js runtime plugin.
- In Netlify Site configuration → Environment variables, set the values from `.env.example`.
- Required for admin features: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY`.
- Optional integrations need their corresponding secrets. Never expose service-role or WhatsApp secrets in client-side code.
- After setting environment variables, trigger a fresh deploy.


## Before first production deploy
1. Create/configure the Supabase project.
2. Run `supabase/schema.sql`, then the feature SQL files required by the enabled modules (including `team-assignments.sql`).
3. Add the required environment variables from `.env.example` in Netlify.
4. Deploy from a Git repository connected to Netlify, or use the Netlify CLI. This is a Next.js server-rendered app; a plain static drag-and-drop deploy is not supported.
5. Run a fresh deploy after environment variables are saved.
