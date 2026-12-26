import Link from "next/link";
import {requireUser} from "@/lib/supabase/server";
export default async function Page(){
 const {s}=await requireUser(); const {data}=await s.from("clients").select("id,name,phone").order("created_at",{ascending:false});
 return <><h1 className="serif mb-6 text-4xl">Clients</h1>{!data?.length&&<p>No clients yet.</p>}{data?.map(c=><p key={c.id} className="border-b py-3"><Link className="underline" href={"/admin/clients/"+c.id}>{c.name}</Link>, {c.phone}</p>)}</>}
