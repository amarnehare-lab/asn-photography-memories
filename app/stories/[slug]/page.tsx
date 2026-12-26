import {notFound} from "next/navigation";
import {Story} from "@/components/Story";
import {stories} from "@/lib/content";
export function generateStaticParams(){return stories.map(s=>({slug:s.slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; if(!stories.some(s=>s.slug===slug)) notFound(); return <Story slug={slug}/>}
