"use client";
import {useState} from "react";
import {saveQuote,type Input} from "@/app/admin/(panel)/quotes/actions";
import {packages,serviceList,totals,rs} from "@/lib/quote";
const box="block w-full border bg-white p-2";
export function QuoteBuilder({initial,clients}:{initial:Input;clients:{id:string;name:string;phone:string}[]}){
 const [q,setQ]=useState(initial); const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
 const d=q.data; const set=(p:Partial<Input["data"]>)=>setQ({...q,data:{...d,...p}}); const t=totals(d);
 const num=(v:string)=>Math.max(0,Number(v)||0);
 const event=(i:number,p:object)=>set({events:d.events.map((e,j)=>j===i?{...e,...p}:e)});
 const extra=(i:number,p:object)=>set({extras:d.extras.map((e,j)=>j===i?{...e,...p}:e)});
 return <form className="max-w-3xl space-y-5" onSubmit={async e=>{e.preventDefault();setBusy(true);const m=await saveQuote(q);if(m){setError(m);setBusy(false)}}}>
  <label className="block">Client<select className={box} value={q.clientId} onChange={e=>setQ({...q,clientId:e.target.value})}><option value="">New client</option>{clients.map(c=><option key={c.id} value={c.id}>{c.name} ({c.phone})</option>)}</select></label>
  {!q.clientId&&<div className="grid gap-2 md:grid-cols-3">{([["name","Client name"],["phone","Mobile number"],["whatsapp","WhatsApp number"]] as const).map(([k,l])=><input key={k} aria-label={l} placeholder={l} required={k!=="whatsapp"} className={box} value={q.client[k]} onChange={e=>setQ({...q,client:{...q.client,[k]:e.target.value}})}/>)}</div>}
  <h2 className="serif text-2xl">Events</h2>
  {d.events.map((ev,i)=><div key={i} className="grid gap-2 md:grid-cols-5"><input aria-label="Event type" placeholder="Haldi, Wedding" required list="types" className={box} value={ev.type} onChange={e=>event(i,{type:e.target.value})}/><input aria-label="Event date" type="date" required className={box} value={ev.date} onChange={e=>event(i,{date:e.target.value})}/><input aria-label="Location" placeholder="Location" className={box} value={ev.location} onChange={e=>event(i,{location:e.target.value})}/><input aria-label="Event price" type="number" min="0" placeholder="Price" className={box} value={ev.price||""} onChange={e=>event(i,{price:num(e.target.value)})}/><button type="button" onClick={()=>set({events:d.events.filter((_,j)=>j!==i)})}>Remove</button></div>)}
  <datalist id="types">{["Haldi","Mehendi","Sangeet","Wedding","Reception","Engagement","Pre-wedding"].map(x=><option key={x} value={x}/>)}</datalist>
  <button type="button" className="underline" onClick={()=>set({events:[...d.events,{type:"",date:"",location:"",price:0}]})}>Add event</button>
  <div className="grid gap-2 md:grid-cols-2"><label>Package<select className={box} value={d.packageName} onChange={e=>set({packageName:e.target.value,packagePrice:packages.find(p=>p[0]===e.target.value)?.[1]??0})}>{packages.map(p=><option key={p[0]}>{p[0]}</option>)}</select></label><label>Package price<input type="number" min="0" className={box} value={d.packagePrice||""} onChange={e=>set({packagePrice:num(e.target.value)})}/></label></div>
  <fieldset className="grid grid-cols-2 gap-1"><legend>Services included</legend>{serviceList.map(x=><label key={x} className="flex gap-2"><input type="checkbox" checked={d.services.includes(x)} onChange={e=>set({services:e.target.checked?[...d.services,x]:d.services.filter(y=>y!==x)})}/>{x}</label>)}</fieldset>
  <h2 className="serif text-2xl">Custom and extra services</h2>
  {d.extras.map((x,i)=><div key={i} className="flex gap-2"><input aria-label="Service" placeholder="Service" required className={box} value={x.name} onChange={e=>extra(i,{name:e.target.value})}/><input aria-label="Amount" type="number" min="0" className={box} value={x.amount||""} onChange={e=>extra(i,{amount:num(e.target.value)})}/><button type="button" onClick={()=>set({extras:d.extras.filter((_,j)=>j!==i)})}>Remove</button></div>)}
  <button type="button" className="underline" onClick={()=>set({extras:[...d.extras,{name:"",amount:0}]})}>Add service</button>
  <div className="grid gap-2 md:grid-cols-3"><label>Discount<input type="number" min="0" max={t.subtotal} className={box} value={d.discount||""} onChange={e=>set({discount:num(e.target.value)})}/></label><label>Advance<input type="number" min="0" max={t.total} className={box} value={q.advance||""} onChange={e=>setQ({...q,advance:num(e.target.value)})}/></label><label>Valid until<input type="date" required className={box} value={q.valid_until} onChange={e=>setQ({...q,valid_until:e.target.value})}/></label></div>
  <label className="block">Event requirements<textarea className={box} value={d.requirements} onChange={e=>set({requirements:e.target.value})}/></label>
  <label className="block">Terms and conditions<textarea rows={4} className={box} value={d.terms} onChange={e=>set({terms:e.target.value})}/></label>
  <p className="bg-[#eee9e4] p-4">Total {rs(t.total)}. Balance after advance {rs(t.total-q.advance)}.</p>
  {error&&<p role="alert" className="text-red-800">{error}</p>}
  <button disabled={busy} className="bg-[#1d1715] px-6 py-3 text-white">Save draft and generate quotation</button></form>}
