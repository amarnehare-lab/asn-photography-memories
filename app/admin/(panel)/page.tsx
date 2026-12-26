import Link from "next/link";
import {Greetings} from "@/components/Greetings";
import {requireUser} from "@/lib/supabase/server";
import {forms} from "@/lib/forms";
type Row={id:string;title:string;event_date:string;status:string;clients:{name:string}|null};
const inr=(n:number)=>"₹"+n.toLocaleString("en-IN");
export default async function Dashboard({searchParams}:{searchParams:Promise<{saved?:string}>}){
 const {s,role}=await requireUser(); const {saved}=await searchParams; const admin=role==="admin";
 const today=new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Kolkata"});
 const count=(t:string)=>s.from(t).select("*",{count:"exact",head:true});
 const cols="id,title,event_date,status,clients(name)";
 const res=await Promise.all([
  count("clients"),count("enquiries").eq("status","new"),count("bookings").eq("status","confirmed"),
  count("bookings").gt("event_date",today).in("status",["tentative","confirmed"]),
  count("bookings").eq("event_date",today).neq("status","cancelled"),
  s.from("bookings").select(cols).order("created_at",{ascending:false}).limit(8),
  s.from("bookings").select(cols).gte("event_date",today).in("status",["tentative","confirmed"]).order("event_date").limit(6),
  s.from("finance_monthly").select("*").order("month"),
 ]);
 const failed=res.find(r=>r.error); if(failed) throw new Error(failed.error!.message);
 const [clients,fresh,confirmed,upcoming,todays,recent,next,fin]=res;
 const months=(fin.data??[]).map(m=>({month:m.month as string,income:Number(m.income),expense:Number(m.expense),pending:Number(m.pending)}));
 const sum=(k:"income"|"pending")=>months.reduce((a,m)=>a+m[k],0);
 const now=months.find(m=>m.month===today.slice(0,7));
 const cards:[string,string|number][]=[["Total Clients",clients.count??0],["New Enquiries",fresh.count??0],["Confirmed Bookings",confirmed.count??0],["Upcoming Events",upcoming.count??0],["Today's Events",todays.count??0]];
 if(admin) cards.push(["Total Income",inr(sum("income"))],["Pending Payments",inr(sum("pending"))],["Monthly Expenses",inr(now?.expense??0)],["Monthly Profit",inr((now?.income??0)-(now?.expense??0))]);
 const last=Array.from({length:6},(_,i)=>{const [y,m]=today.split("-").map(Number);const key=new Date(Date.UTC(y,m-6+i,1)).toISOString().slice(0,7);return {key,value:months.find(x=>x.month===key)?.income??0}});
 const max=Math.max(1,...last.map(m=>m.value));
 const h="serif mb-4 mt-10 text-3xl";
 return <>
  <h1 className="serif text-4xl">Dashboard</h1>{saved&&<p role="status" className="mt-2 text-green-800">Saved.</p>}
  <div className="my-6 flex flex-wrap gap-3">{Object.entries(forms).filter(([,f])=>admin||!f.adminOnly).map(([k,f])=><Link key={k} href={"/admin/new/"+k} className="border border-[#1d1715] px-4 py-2 text-sm">{f.title}</Link>)}</div>
  <div className="grid grid-cols-2 gap-3 xl:grid-cols-5">{cards.map(([l,v])=><div key={l} className="bg-[#eee9e4] p-4"><p className="text-sm">{l}</p><p className="serif mt-2 text-3xl">{v}</p></div>)}</div>
  <section id="bookings"><h2 className={h}>Recent bookings</h2><div className="overflow-x-auto"><table className="w-full min-w-[32rem] text-left"><thead><tr>{["Client","Event","Date","Status"].map(x=><th key={x} className="border-b py-2 font-normal">{x}</th>)}</tr></thead><tbody>{(recent.data as unknown as Row[]).map(b=><tr key={b.id} className="border-b border-black/10"><td className="py-3">{b.clients?.name}</td><td>{b.title}</td><td>{b.event_date}</td><td className="capitalize">{b.status}</td></tr>)}</tbody></table></div>{!recent.data?.length&&<p className="py-3">No bookings yet. Add a client, then create a booking.</p>}</section>
  <section id="events"><h2 className={h}>Upcoming events</h2>{(next.data as unknown as Row[]).map(b=><p key={b.id} className="border-b border-black/10 py-3">{b.event_date}: {b.title}, {b.clients?.name}</p>)}{!next.data?.length&&<p>Nothing scheduled.</p>}</section>
  {admin&&<section id="revenue"><h2 className={h}>Monthly revenue</h2><div className="flex h-56 items-end gap-3">{last.map(m=><div key={m.key} className="flex h-full flex-1 flex-col justify-end text-center text-xs"><span>{inr(m.value)}</span><div className="bg-[#b59a85]" style={{height:`${(m.value/max)*75}%`}}/><span className="pt-1">{m.key}</span></div>)}</div></section>}
 <Greetings/>
 </>}
