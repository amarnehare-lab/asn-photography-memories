export type Line={name:string;amount:number};
export type Event={type:string;date:string;location:string;price:number};
export type QuoteData={packageName:string;packagePrice:number;services:string[];events:Event[];extras:Line[];discount:number;requirements:string;terms:string};
export const packages:[string,number][]=[["Custom",0],["1.5 Lakh Package (2 days)",150000],["2.5 Lakh Package (2 days)",250000],["3.5 Lakh Package (2 days)",350000]];
export const serviceList=["Traditional photography","Candid photography","Traditional video","Cinematic film","Pre-wedding shoot","Wedding album","Drone","LED wall"];
export const defaultTerms="LED wall, drone, travel, stay and food are charged extra unless listed in this quotation.";
export const totals=(d:QuoteData)=>{const subtotal=d.packagePrice+d.events.reduce((a,e)=>a+e.price,0)+d.extras.reduce((a,x)=>a+x.amount,0);return {subtotal,total:Math.max(0,subtotal-d.discount)}};
export const rs=(n:number)=>"Rs. "+n.toLocaleString("en-IN");
