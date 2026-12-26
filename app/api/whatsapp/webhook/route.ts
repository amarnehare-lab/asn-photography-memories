import {createHmac,timingSafeEqual} from "crypto";
import {service} from "@/lib/supabase/service";
import {phoneNo} from "@/lib/wishes";
export async function GET(req:Request){
 const q=new URL(req.url).searchParams;
 const ok=process.env.WHATSAPP_VERIFY_TOKEN&&q.get("hub.verify_token")===process.env.WHATSAPP_VERIFY_TOKEN;
 return new Response(ok?q.get("hub.challenge"):"Forbidden",{status:ok?200:403});
}
export async function POST(req:Request){
 const raw=await req.text();
 const want=Buffer.from("sha256="+createHmac("sha256",process.env.WHATSAPP_APP_SECRET!).update(raw).digest("hex"));
 const got=Buffer.from(req.headers.get("x-hub-signature-256")??"");
 if(want.length!==got.length||!timingSafeEqual(want,got)) return new Response("Forbidden",{status:403});
 const s=service();
 for(const e of JSON.parse(raw).entry??[]) for(const {value} of e.changes??[]){
  for(const st of value.statuses??[]) await s.from("wish_log").update({status:st.status,error:st.errors?.[0]?.title??null}).eq("wa_id",st.id);
  for(const m of value.messages??[]) if(/^\s*stop\b/i.test(m.text?.body??m.button?.text??"")){
   const {data}=await s.from("clients").select("id,phone,partner_phone").eq("wa_consent",true);
   const ids=(data??[]).filter(c=>[c.phone,c.partner_phone].some(p=>p&&phoneNo(p)===m.from)).map(c=>c.id);
   if(ids.length){const {error}=await s.from("clients").update({wa_consent:false}).in("id",ids);if(error)return new Response("Retry",{status:500})}
  }
 }
 return new Response("ok");
}
