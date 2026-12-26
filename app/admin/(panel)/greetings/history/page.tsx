import {requireUser} from "@/lib/supabase/server";
import {redirect} from "next/navigation";
import {retry} from "../actions";
export default async function Page(){
 const {s,role}=await requireUser(); if(role!=="admin") redirect("/admin");
 const {data}=await s.from("wish_log").select("*").order("created_at",{ascending:false}).limit(200);
 return <><h1 className="serif mb-6 text-4xl">WhatsApp message history</h1>{!data?.length&&<p>No messages yet.</p>}{(data??[]).map(m=><div key={m.id} className="border-b py-3"><p>{new Date(m.created_at).toLocaleString("en-IN",{timeZone:"Asia/Kolkata"})}: {m.person}, {m.phone}, {m.kind}, <b>{m.status}</b> {m.error}</p>
  {m.status==="failed"&&<form action={retry}><input type="hidden" name="id" value={m.id}/><button className="underline">Retry (sends only if the date is today)</button></form>}</div>)}</>}
