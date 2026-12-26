import {createServerClient} from "@supabase/ssr";
import {cookies} from "next/headers";
import {redirect} from "next/navigation";
export async function db(){
 const store=await cookies();
 return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,{cookies:{getAll:()=>store.getAll(),setAll:l=>{try{l.forEach(c=>store.set(c.name,c.value,c.options))}catch{}}}});
}
export async function requireUser(){
 const s=await db(); const {data:{user}}=await s.auth.getUser();
 if(!user) redirect("/admin/login");
 const {data}=await s.from("profiles").select("role").eq("id",user.id).single();
 if(data?.role!=="admin"&&data?.role!=="staff") redirect("/admin/login?error=access");
 return {s,role:data.role as "admin"|"staff"};
}
