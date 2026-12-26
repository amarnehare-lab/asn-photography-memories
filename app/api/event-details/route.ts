import {db} from "@/lib/supabase/server";
export async function POST(req:Request){
 const d=await req.json().catch(()=>null);
 if(!d?.bride||!d?.groom||!d?.bridePhone||!d?.groomPhone||!d?.weddingDate||!d?.consent) return Response.json({ok:false},{status:400});
 const s=await db();
 const {error}=await s.from("event_forms").insert({bride:d.bride,groom:d.groom,bride_phone:d.bridePhone,groom_phone:d.groomPhone,bride_dob:d.brideDob||null,groom_dob:d.groomDob||null,wedding_date:d.weddingDate,data:d});
 if(error) console.error(error.message);
 return Response.json({ok:!error},{status:error?500:200});
}
