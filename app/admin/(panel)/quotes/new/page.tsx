import {QuoteEditor} from "@/components/QuoteEditor";
export default async function Page({searchParams}:{searchParams:Promise<{client?:string}>}){return <QuoteEditor clientId={(await searchParams).client}/>}
