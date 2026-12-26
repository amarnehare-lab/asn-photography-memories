import {requireUser} from "@/lib/supabase/server";
const wa=(p:string,t:string)=>{const n=p.replace(/\D/g,"").replace(/^0/,"");return `https://wa.me/${n.length===10?"91"+n:n}?text=${encodeURIComponent(t)}`};
export default async function Wishes(){
 const {s}=await requireUser();
 const {data,error}=await s.from("event_forms").select("*").order("wedding_date",{ascending:false});
 if(error) throw new Error(error.message);
 const today=Date.parse(new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Kolkata"}));
 const next=(date:string)=>{const [y,m,d]=date.split("-").map(Number);let year=new Date(today).getUTCFullYear();if(Date.UTC(year,m-1,d)<today)year++;return {days:(Date.UTC(year,m-1,d)-today)/864e5,years:year-y}};
 const list=(data??[]).flatMap(f=>{
  const out:{key:string;label:string;days:number;to:[string,string][];msg:string}[]=[];
  for(const [who,name,dob,phone] of [["b",f.bride,f.bride_dob,f.bride_phone],["g",f.groom,f.groom_dob,f.groom_phone]]) if(dob) out.push({key:f.id+who,label:`${name}: birthday`,days:next(dob).days,to:[[name,phone]],msg:`Happy Birthday ${name}! Wishing you a wonderful year. From ASN Photography Memories.`});
  const a=next(f.wedding_date);
  if(a.years>0) out.push({key:f.id+"a",label:`${f.bride} & ${f.groom}: anniversary`,days:a.days,to:[[f.bride,f.bride_phone],[f.groom,f.groom_phone]],msg:`Happy Anniversary ${f.bride} & ${f.groom}! It is a joy to be part of your memories. From ASN Photography Memories.`});
  return out;
 }).filter(x=>x.days<=30).sort((a,b)=>a.days-b.days);
 const link=(u:unknown)=>typeof u==="string"&&u.startsWith("https://")?<a className="underline" href={u} target="_blank" rel="noreferrer">Open map</a>:null;
 return <><h1 className="serif text-4xl">Wishes in the next 30 days</h1>
  {!list.length&&<p className="mt-4">No birthdays or anniversaries coming up.</p>}
  {list.map(x=><div key={x.key} className="flex flex-wrap items-center gap-3 border-b border-black/10 py-4"><p className="flex-1">{x.label} {x.days===0?"(today)":`(in ${x.days} days)`}</p>{x.to.map(([n,p])=><a key={n} className="border px-3 py-2 text-sm" href={wa(p,x.msg)} target="_blank" rel="noreferrer">Wish {n}</a>)}</div>)}
  <h2 className="serif mb-4 mt-10 text-3xl">Event details</h2>
  {(data??[]).map(f=>{const d=f.data as Record<string,string>;return <details key={f.id} className="border-b border-black/10 py-3"><summary>{f.bride} & {f.groom}, {f.wedding_date}</summary>
   <p>{f.bride_phone}, {f.groom_phone}. {d.clientAddress} {link(d.clientMap)}</p>
   {Object.keys(d).filter(k=>k.startsWith("eventName")).map(k=>{const n=k.slice(9);return <p key={k} className="pt-2">{d[k]}: {d["eventDate"+n]} {d["start"+n]} {d["venue"+n]} {link(d["map"+n])}</p>})}</details>})}
 </>}
