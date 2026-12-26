"use server";
import {redirect} from "next/navigation";
import {requireUser} from "@/lib/supabase/server";
async function admin(){const {s,role}=await requireUser();if(role!=="admin")redirect("/admin");return s}
const val=(f:FormData,k:string)=>String(f.get(k)??"").trim()||null;
export async function saveClient(f:FormData){
 const s=await admin();
 const row=Object.fromEntries(["birthday","partner_name","partner_phone","partner_birthday","wedding_date"].map(k=>[k,val(f,k)]));
 const {error}=await s.from("clients").update({...row,wa_consent:f.get("wa_consent")==="on"}).eq("id",val(f,"id"));
 if(error) throw new Error(error.message);
 redirect("/admin/greetings/clients?saved=1");
}
export async function saveTemplate(f:FormData){
 const s=await admin(); const kind=val(f,"kind")!;
 const row:Record<string,unknown>={enabled:f.get("enabled")==="on",send_time:val(f,"send_time"),template_name:val(f,"template_name"),language:val(f,"language"),message:val(f,"message")};
 if(f.get("remove")==="on") row.poster_url=null;
 const file=f.get("poster") as File;
 if(file?.size){
  if(!["image/jpeg","image/png"].includes(file.type)) throw new Error("Poster must be JPG or PNG");
  const path=`${kind}-${Date.now()}.${file.type==="image/png"?"png":"jpg"}`;
  const up=await s.storage.from("posters").upload(path,file,{contentType:file.type});
  if(up.error) throw new Error(up.error.message);
  row.poster_url=s.storage.from("posters").getPublicUrl(path).data.publicUrl;
 }
 const {error}=await s.from("wish_settings").update(row).eq("kind",kind);
 if(error) throw new Error(error.message);
 redirect("/admin/greetings/templates?saved=1");
}
export async function retry(f:FormData){const s=await admin();await s.from("wish_log").delete().eq("id",val(f,"id")).eq("status","failed");redirect("/admin/greetings/history")}
