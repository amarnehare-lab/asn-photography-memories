import Link from "next/link";
import {db} from "@/lib/supabase/server";
import {wishes,type Client} from "@/lib/wishes";
export async function Greetings(){
 const s=await db(); const {data,error}=await s.from("clients").select("*");
 if(error) return <p className="mt-8">Run supabase/whatsapp.sql to enable greetings.</p>;
 const all=wishes(data as Client[]).filter((w,i,a)=>w.days<=30&&a.findIndex(x=>x.client.id===w.client.id&&x.kind===w.kind&&x.person===w.person)===i);
 const sections:[string,"birthday"|"anniversary",boolean][]=[["Today's Birthdays","birthday",true],["Upcoming Birthdays","birthday",false],["Today's Anniversaries","anniversary",true],["Upcoming Anniversaries","anniversary",false]];
 return <div className="mt-10 grid gap-4 md:grid-cols-2">{sections.map(([title,kind,today])=>{const rows=all.filter(w=>w.kind===kind&&(w.days===0)===today);return <section key={title} className="bg-[#eee9e4] p-4"><h2 className="serif text-2xl">{title}</h2>{rows.map(w=><p key={w.client.id+w.person} className="pt-2">{w.person}{!today&&`, in ${w.days} days`}{!w.client.wa_consent&&" (no consent, will not send)"}</p>)}{!rows.length&&<p className="pt-2 text-sm">None</p>}</section>})}<Link href="/admin/greetings" className="underline">Greetings and settings</Link></div>}
