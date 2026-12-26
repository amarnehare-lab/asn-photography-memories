"use server";
import {redirect} from "next/navigation";
import {requireUser} from "@/lib/supabase/server";
import {totals,type QuoteData} from "@/lib/quote";
import {istNow} from "@/lib/wishes";
async function admin(){const {s,role}=await requireUser();if(role!=="admin")redirect("/admin");return s}
const must=<T,>(r:{data:T;error:{message:string}|null})=>{if(r.error)throw new Error(r.error.message);return r.data};
export type Input={id?:string;clientId:string;client:{name:string;phone:string;whatsapp:string};valid_until:string;advance:number;data:QuoteData};
export async function saveQuote(q:Input){
 const s=await admin(); const {total}=totals(q.data);
 if(q.advance>total||q.advance<0) return "Advance cannot be more than the total.";
 let client_id=q.clientId;
 if(!client_id){const r=await s.from("clients").insert({name:q.client.name,phone:q.client.phone,whatsapp:q.client.whatsapp||null}).select("id").single();client_id=must(r)!.id}
 const row={client_id,valid_until:q.valid_until,advance:q.advance,total,data:q.data};
 const r=q.id?await s.from("quotes").update(row).eq("id",q.id).neq("status","converted").select("id").single():await s.from("quotes").insert({...row,quote_date:istNow().date}).select("id").single();
 redirect("/admin/quotes/"+must(r)!.id);
}
export async function duplicate(id:string){
 const s=await admin(); const q=must(await s.from("quotes").select("*").eq("id",id).single());
 const valid=new Date(Date.parse(istNow().date)+15*864e5).toISOString().slice(0,10);
 const r=await s.from("quotes").insert({client_id:q.client_id,data:q.data,total:q.total,advance:q.advance,quote_date:istNow().date,valid_until:valid}).select("id").single();
 redirect("/admin/quotes/"+must(r)!.id+"/edit");
}
export async function accept(id:string){const s=await admin();must(await s.from("quotes").update({status:"accepted"}).eq("id",id).in("status",["draft","sent"]));redirect("/admin/quotes/"+id)}
export async function convert(id:string,f:FormData){const s=await admin();must(await s.rpc("convert_quote",{q:id,advance_received:f.get("received")==="on"}));redirect("/admin/quotes/"+id)}
export async function logShare(id:string,phone:string){const s=await admin();must(await s.from("quote_shares").insert({quote_id:id,phone}));must(await s.from("quotes").update({status:"sent"}).eq("id",id).eq("status","draft"))}
export async function markReceived(id:string,clientId:string){const s=await admin();must(await s.from("payments").update({status:"received",pay_date:istNow().date}).eq("id",id).eq("status","due"));redirect("/admin/clients/"+clientId)}
