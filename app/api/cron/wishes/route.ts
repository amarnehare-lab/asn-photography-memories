import {service} from "@/lib/supabase/service";
import {wishes,istNow,type Client} from "@/lib/wishes";
export const maxDuration=60;
const clean=(t:string)=>t.replace(/\s+/g," ").trim();
export async function GET(req:Request){
 if(!process.env.CRON_SECRET||req.headers.get("authorization")!==`Bearer ${process.env.CRON_SECRET}`) return new Response("Unauthorized",{status:401});
 const s=service(); const now=istNow();
 const [c,st]=await Promise.all([s.from("clients").select("*").eq("wa_consent",true),s.from("wish_settings").select("*").eq("enabled",true)]);
 if(c.error||st.error) return new Response("Database error",{status:500});
 let sent=0,failed=0;
 for(const w of wishes(c.data as Client[],now.date).filter(x=>x.days===0)){
  const cfg=st.data.find(x=>x.kind===w.kind);
  if(!cfg||now.time<cfg.send_time.slice(0,5)) continue;
  // the unique key stops a second message in the same year
  const claim=await s.from("wish_log").insert({client_id:w.client.id,kind:w.kind,person:w.person,phone:w.phone,year:Number(now.date.slice(0,4))}).select("id").single();
  if(claim.error) continue;
  const components:object[]=[{type:"body",parameters:[{type:"text",text:clean(w.person)},{type:"text",text:clean(cfg.message)}]}];
  if(cfg.poster_url) components.unshift({type:"header",parameters:[{type:"image",image:{link:cfg.poster_url}}]});
  let update:{status:string;wa_id?:string;error?:string};
  try{
   const r=await fetch(`https://graph.facebook.com/${process.env.WHATSAPP_API_VERSION}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,{method:"POST",signal:AbortSignal.timeout(10000),headers:{Authorization:`Bearer ${process.env.WHATSAPP_TOKEN}`,"Content-Type":"application/json"},body:JSON.stringify({messaging_product:"whatsapp",to:w.phone,type:"template",template:{name:cfg.template_name,language:{code:cfg.language},components}})});
   const j=await r.json();
   update=r.ok?{status:"accepted",wa_id:j.messages?.[0]?.id}:{status:"failed",error:j.error?.message??String(r.status)};
  }catch(e){update={status:"failed",error:String(e)}}
  update.status==="failed"?failed++:sent++;
  await s.from("wish_log").update(update).eq("id",claim.data.id);
 }
 return Response.json({sent,failed});
}
