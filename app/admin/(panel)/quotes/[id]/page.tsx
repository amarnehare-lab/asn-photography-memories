import Link from "next/link";
import {redirect,notFound} from "next/navigation";
import {requireUser} from "@/lib/supabase/server";
import {QuoteTools} from "@/components/QuoteTools";
import {totals,rs} from "@/lib/quote";
import {accept,convert,duplicate} from "../actions";
export default async function Page({params}:{params:Promise<{id:string}>}){
 const {id}=await params; const {s,role}=await requireUser(); if(role!=="admin") redirect("/admin");
 const {data:q}=await s.from("quotes").select("*,clients(name,phone,whatsapp),quote_shares(id,phone,created_at)").eq("id",id).single();
 if(!q) notFound();
 const doc={id,number:q.number,quote_date:q.quote_date,valid_until:q.valid_until,advance:Number(q.advance),data:q.data,client:q.clients};
 return <><h1 className="serif text-4xl">{q.number}</h1><p>{q.clients.name}, {q.status}. Total {rs(totals(q.data).total)}, balance {rs(Number(q.total)-Number(q.advance))}.</p>
  <QuoteTools q={{...doc,invoice:false}}/>
  <div className="flex flex-wrap gap-4"><Link className="underline" href={"/admin/clients/"+q.client_id}>Client profile</Link>{q.status!=="converted"&&<Link className="underline" href={`/admin/quotes/${id}/edit`}>Edit</Link>}<form action={duplicate.bind(null,id)}><button className="underline">Duplicate</button></form>{(q.status==="draft"||q.status==="sent")&&<form action={accept.bind(null,id)}><button className="underline">Mark accepted</button></form>}</div>
  {q.status==="accepted"&&<form action={convert.bind(null,id)} className="mt-6 space-y-3"><label className="flex gap-2"><input type="checkbox" name="received"/>I have received the advance</label><button className="bg-[#1d1715] px-5 py-3 text-white">Convert into confirmed booking</button></form>}
  {q.status==="converted"&&<><h2 className="serif mt-8 text-2xl">Invoice</h2><QuoteTools q={{...doc,invoice:true}}/></>}
  <h2 className="serif mt-8 text-2xl">Sharing history</h2>{!q.quote_shares.length&&<p>Not shared yet.</p>}{q.quote_shares.map((h:{id:string;phone:string;created_at:string})=><p key={h.id}>WhatsApp opened for {h.phone}: {new Date(h.created_at).toLocaleString("en-IN",{timeZone:"Asia/Kolkata"})}</p>)}</>}
