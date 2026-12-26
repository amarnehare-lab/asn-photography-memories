import {QuoteEditor} from "@/components/QuoteEditor";
export default async function Page({params}:{params:Promise<{id:string}>}){return <QuoteEditor id={(await params).id}/>}
