import Link from "next/link";
import {notFound} from "next/navigation";
import {requireUser} from "@/lib/supabase/server";
import {markReceived} from "../../quotes/actions";
type Booking={id:string;title:string;event_date:string;venue:string;status:string;payments?:{id:string;amount:number;status:string;pay_date:string}[]};
export default async function Page({params}:{params:Promise<{id:string}>}){
 const {id}=await params; const {s,role}=await requireUser(); const admin=role==="admin";
 const {data:c}=await s.from("clients").select("*").eq("id",id).single(); if(!c) notFound();
 const {data:b}=await s.from("bookings").select(admin?"*,payments(*)":"*").eq("client_id",id).order("event_date");
 const quotes=admin?(await s.from("quotes").select("id,number,status,total").eq("client_id",id).order("created_at",{ascending:false})).data:null;
 return <><h1 className="serif text-4xl">{c.name}</h1><p>Mobile {c.phone}. WhatsApp {c.whatsapp||c.phone}.</p>
  {admin&&<><p className="my-4"><Link className="bg-[#1d1715] px-5 py-3 text-white" href={"/admin/quotes/new?client="+id}>Generate quotation</Link></p><h2 className="serif mt-8 text-2xl">Quotations</h2>{quotes?.map(q=><p key={q.id}><Link className="underline" href={"/admin/quotes/"+q.id}>{q.number}</Link>, {q.status}, Rs. {Number(q.total).toLocaleString("en-IN")}</p>)}</>}
  <h2 className="serif mt-8 text-2xl">Bookings{admin&&" and payments"}</h2>{(b as unknown as Booking[]|null)?.map(x=><div key={x.id} className="border-b py-3"><p>{x.event_date}: {x.title}, {x.venue}, {x.status}</p>{x.payments?.map(p=><form key={p.id} action={markReceived.bind(null,p.id,id)} className="flex gap-3"><span>Rs. {Number(p.amount).toLocaleString("en-IN")}, {p.status}, {p.pay_date}</span>{p.status==="due"&&<button className="underline">Mark received</button>}</form>)}</div>)}</>}
