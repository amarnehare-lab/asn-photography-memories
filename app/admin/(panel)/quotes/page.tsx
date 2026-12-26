import Link from "next/link";
import {requireUser} from "@/lib/supabase/server";
import {redirect} from "next/navigation";
export default async function Page(){
 const {s,role}=await requireUser(); if(role!=="admin") redirect("/admin");
 const {data,error}=await s.from("quotes").select("id,number,status,total,quote_date,clients(name)").order("created_at",{ascending:false});
 if(error) throw new Error(error.message);
 return <><h1 className="serif text-4xl">Quotations</h1><p className="my-4"><Link className="underline" href="/admin/quotes/new">New quotation</Link></p>{!data.length&&<p>No quotations yet.</p>}{data.map(q=><p key={q.id} className="border-b py-3"><Link className="underline" href={"/admin/quotes/"+q.id}>{q.number}</Link> {(q.clients as unknown as {name:string})?.name}, Rs. {Number(q.total).toLocaleString("en-IN")}, {q.status}</p>)}</>}
