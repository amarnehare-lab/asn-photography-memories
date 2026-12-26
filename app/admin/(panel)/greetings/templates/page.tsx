import {requireUser} from "@/lib/supabase/server";
import {redirect} from "next/navigation";
import {saveTemplate} from "../actions";
export default async function Page(){
 const {s,role}=await requireUser(); if(role!=="admin") redirect("/admin");
 const {data}=await s.from("wish_settings").select("*").order("kind",{ascending:false});
 const box="block w-full border bg-white p-2";
 return <div className="grid gap-8 lg:grid-cols-2">{(data??[]).map(t=><form key={t.kind} action={saveTemplate} className="space-y-3"><h2 className="serif text-3xl capitalize">{t.kind} message</h2><input type="hidden" name="kind" value={t.kind}/>
  <label className="flex gap-2"><input type="checkbox" name="enabled" defaultChecked={t.enabled}/>Send automatically</label>
  <label className="block">Send time (IST)<input type="time" name="send_time" defaultValue={t.send_time.slice(0,5)} required className={box}/></label>
  <label className="block">Approved template name<input name="template_name" defaultValue={t.template_name} required className={box}/></label>
  <label className="block">Template language code<input name="language" defaultValue={t.language} required className={box}/></label>
  <label className="block">Your message (second blank in the template)<textarea name="message" defaultValue={t.message} required maxLength={500} className={box}/></label>
  <label className="block">Poster (JPG or PNG, under 4 MB)<input type="file" name="poster" accept="image/jpeg,image/png" className={box}/></label>
  {t.poster_url&&<><img src={t.poster_url} alt="Current poster" className="max-w-48"/><label className="flex gap-2"><input type="checkbox" name="remove"/>Remove poster</label></>}
  <button className="bg-[#1d1715] px-6 py-2 text-white">Save</button></form>)}</div>}
