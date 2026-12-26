import {requireUser} from "@/lib/supabase/server";
import {redirect} from "next/navigation";
import {saveClient} from "../actions";
export default async function Page(){
 const {s,role}=await requireUser(); if(role!=="admin") redirect("/admin");
 const {data}=await s.from("clients").select("*").order("name");
 const fields=[["birthday","Birthday","date"],["partner_name","Partner name","text"],["partner_phone","Partner phone","tel"],["partner_birthday","Partner birthday","date"],["wedding_date","Wedding date","date"]];
 return <><h1 className="serif mb-6 text-4xl">Client dates and consent</h1>{(data??[]).map(c=><details key={c.id} className="border-b py-3"><summary>{c.name}, {c.phone}{c.wa_consent?"":" (messages off)"}</summary>
  <form action={saveClient} className="grid max-w-xl gap-3 py-3"><input type="hidden" name="id" value={c.id}/>{fields.map(([n,l,t])=><label key={n}>{l}<input name={n} type={t} defaultValue={c[n]??""} className="block w-full border bg-white p-2"/></label>)}
  <label className="flex gap-2"><input type="checkbox" name="wa_consent" defaultChecked={c.wa_consent}/>Client agreed to automated WhatsApp wishes</label><button className="bg-[#1d1715] py-2 text-white">Save</button></form></details>)}</>}
