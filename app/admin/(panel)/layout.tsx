import Link from "next/link";
import {requireUser} from "@/lib/supabase/server";
import {forms} from "@/lib/forms";
import {logout} from "../actions";
export default async function Panel({children}:{children:React.ReactNode}){
 const {role}=await requireUser();
 const links=[["Dashboard","/admin"],["Clients","/admin/clients"],["Bookings","/admin#bookings"],...(role==="admin"?[["Shooting Team","/admin/team"]]:[]),...(role==="admin"?[["Quotations","/admin/quotes"]]:[]),["Events","/admin#events"],["Wishes & event details","/admin/wishes"],["Birthdays & anniversaries","/admin/greetings"],...(role==="admin"?[["Revenue","/admin#revenue"]]:[]),...Object.entries(forms).filter(([,f])=>role==="admin"||!f.adminOnly).map(([k,f])=>[f.title,"/admin/new/"+k])];
 const menu=<nav className="flex flex-col gap-3 py-4">{links.map(([l,h])=><Link key={h} href={h} className="hover:text-[#d9c5ae]">{l}</Link>)}<form action={logout}><button className="underline">Log out</button></form></nav>;
 return <div className="min-h-screen md:flex"><aside className="bg-[#1d1715] p-5 text-[#fbfaf8] md:w-60 md:shrink-0"><p className="serif text-2xl">ASN Memories</p><p className="text-sm capitalize opacity-60">{role}</p>
  <div className="hidden md:block">{menu}</div><details className="md:hidden"><summary className="pt-3">Menu</summary>{menu}</details></aside><main className="min-w-0 flex-1 p-5 md:p-10">{children}</main></div>}
