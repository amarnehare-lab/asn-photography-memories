import {createClient} from "@supabase/supabase-js";
// server only: bypasses row level security
export const service=()=>createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.SUPABASE_SERVICE_ROLE_KEY!,{auth:{persistSession:false}});
