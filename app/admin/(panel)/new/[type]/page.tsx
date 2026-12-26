import {notFound,redirect} from "next/navigation";
import {requireUser} from "@/lib/supabase/server";
import {forms} from "@/lib/forms";
import {create} from "../../../actions";
export default async function New({params,searchParams}:{params:Promise<{type:string}>;searchParams:Promise<{error?:string}>}){
 const {type}=await params; const {error}=await searchParams; const form=forms[type]; const {s,role}=await requireUser();
 if(!form||(form.adminOnly&&role!=="admin")) notFound();
 if(type==="quotation") redirect("/admin/quotes/new");
 const lists:Record<string,string[][]>={};
 for(const [,,kind] of form.fields){
  if(kind==="clients"){const {data}=await s.from("clients").select("id,name,phone").order("created_at",{ascending:false});lists.clients=(data??[]).map(c=>[c.id,`${c.name} (${c.phone})`])}
  if(kind==="bookings"){const {data}=await s.from("bookings").select("id,title,event_date").order("event_date",{ascending:false});lists.bookings=(data??[]).map(b=>[b.id,`${b.title}, ${b.event_date}`])}
 }
 const cls="mt-1 block w-full border border-black/20 bg-white p-3";
 return <form action={create.bind(null,type)} className="max-w-lg space-y-4"><h1 className="serif text-4xl">{form.title}</h1>
  {error&&<p role="alert" className="text-red-800">Could not save. Check the fields and try again.</p>}
  {form.fields.map(([name,label,kind])=>{const options=Array.isArray(kind)?kind.map(o=>[o,o]):lists[kind];const optional=String(kind).endsWith("?");
   return <label key={name} className="block">{label}{options?<select name={name} required className={cls}>{options.map(([v,t])=><option key={v} value={v}>{t}</option>)}</select>:<input name={name} type={String(kind).replace("?","")} required={!optional} min={kind==="number"?1:undefined} step={kind==="number"?"0.01":undefined} className={cls}/>}</label>})}
  <button className="bg-[#1d1715] px-6 py-3 text-white">Save</button></form>}
