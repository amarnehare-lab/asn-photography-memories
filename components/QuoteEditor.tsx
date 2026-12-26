import {requireUser} from "@/lib/supabase/server";
import {redirect} from "next/navigation";
import {QuoteBuilder} from "./QuoteBuilder";
import {defaultTerms} from "@/lib/quote";
import {istNow} from "@/lib/wishes";
export async function QuoteEditor({id,clientId=""}:{id?:string;clientId?:string}){
 const {s,role}=await requireUser(); if(role!=="admin") redirect("/admin");
 const {data:clients}=await s.from("clients").select("id,name,phone").order("name");
 const old=id?(await s.from("quotes").select("*").eq("id",id).neq("status","converted").single()).data:null;
 if(id&&!old) redirect("/admin/quotes");
 const valid=new Date(Date.parse(istNow().date)+15*864e5).toISOString().slice(0,10);
 return <><h1 className="serif mb-6 text-4xl">{old?"Edit "+old.number:"New quotation"}</h1><QuoteBuilder clients={clients??[]} initial={{id,clientId:old?.client_id??clientId,client:{name:"",phone:"",whatsapp:""},valid_until:old?.valid_until??valid,advance:Number(old?.advance??0),data:old?.data??{packageName:"Custom",packagePrice:0,services:[],events:[{type:"",date:"",location:"",price:0}],extras:[],discount:0,requirements:"",terms:defaultTerms}}}/></>}
