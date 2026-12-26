"use server";
import {redirect} from "next/navigation";
import {db,requireUser} from "@/lib/supabase/server";
import {forms} from "@/lib/forms";
export async function login(f:FormData){
 const s=await db();
 const {error}=await s.auth.signInWithPassword({email:String(f.get("email")),password:String(f.get("password"))});
 redirect(error?"/admin/login?error=login":"/admin");
}
export async function logout(){const s=await db();await s.auth.signOut();redirect("/admin/login")}
export async function create(type:string,f:FormData){
 const {s,role}=await requireUser(); const form=forms[type];
 if(!form||(form.adminOnly&&role!=="admin")) redirect("/admin");
 const row=Object.fromEntries(form.fields.map(([name])=>[name,String(f.get(name)??"").trim()||null]));
 const {error}=await s.from(form.table).insert(row);
 redirect(error?`/admin/new/${type}?error=1`:"/admin?saved=1");
}
