import {db} from "@/lib/supabase/server";
export async function POST(req:Request){
 const l=await req.json().catch(()=>null);
 if(!l?.name||!l?.phone) return Response.json({ok:false},{status:400});
 const s=await db();
 const {error}=await s.from("enquiries").insert({name:l.name,phone:l.phone,event_date:l.date||null,venue:l.venue||null,message:l.message||null});
 if(error) console.error("Enquiry not saved:",error.message);
 return Response.json({ok:!error},{status:error?500:200});
}
