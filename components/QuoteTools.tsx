"use client";
import {logShare} from "@/app/admin/(panel)/quotes/actions";
import {totals,rs,type QuoteData} from "@/lib/quote";
import {phoneNo} from "@/lib/wishes";
export type Doc={id:string;number:string;quote_date:string;valid_until:string;advance:number;data:QuoteData;client:{name:string;phone:string;whatsapp:string|null};invoice:boolean};
async function build(q:Doc){
 const {jsPDF}=await import("jspdf"); const {default:table}=await import("jspdf-autotable");
 const pdf=new jsPDF(); const d=q.data,t=totals(d); let y=16;
 const logo=await fetch("/logo.png").then(r=>r.ok?r.blob():null).catch(()=>null);
 if(logo){const url=await new Promise<string>(res=>{const f=new FileReader();f.onload=()=>res(String(f.result));f.readAsDataURL(logo)});const p=pdf.getImageProperties(url);pdf.addImage(url,"PNG",196-18*p.width/p.height,8,18*p.width/p.height,18)}
 const text=(s:string,size=10)=>{pdf.setFontSize(size);for(const line of pdf.splitTextToSize(s,182)){if(y>282){pdf.addPage();y=16}pdf.text(line,14,y);y+=size*.5}};
 const grid=(head:string[],body:string[][])=>{table(pdf,{startY:y,head:[head],body,headStyles:{fillColor:[90,58,42]}});y=(pdf as unknown as {lastAutoTable:{finalY:number}}).lastAutoTable.finalY+8};
 text("ASN Photography Memories",18);text("Nagpur, Maharashtra. Call or WhatsApp 9049663755");y+=8;
 text(`${q.invoice?"Invoice for":"Quotation"} ${q.number}`,14);text(`Date: ${q.quote_date}${q.invoice?"":`   Valid until: ${q.valid_until}`}`);text(`Client: ${q.client.name}, ${q.client.phone}`);y+=3;
 grid(["Event","Date","Location","Price"],d.events.map(e=>[e.type,e.date,e.location,e.price?rs(e.price):"In package"]));
 text(`Package: ${d.packageName}${d.packagePrice?", "+rs(d.packagePrice):""}`);if(d.services.length)text("Services: "+d.services.join(", "));if(d.requirements)text("Requirements: "+d.requirements);y+=3;
 grid(["Price breakdown","Amount"],[...d.extras.map(x=>[x.name,rs(x.amount)]),["Subtotal",rs(t.subtotal)],["Discount",rs(d.discount)],["Total",rs(t.total)],["Advance",rs(q.advance)],["Remaining balance",rs(t.total-q.advance)]]);
 text("Terms and conditions",12);text(d.terms);
 return pdf;
}
export function QuoteTools({q}:{q:Doc}){
 const name=`${q.invoice?"Invoice":"Quotation"}-${q.number}.pdf`;
 const phone=phoneNo(q.client.whatsapp||q.client.phone);
 const msg=`Hello ${q.client.name}, here is your ${q.invoice?"invoice":"quotation"} ${q.number} from ASN Photography Memories. Total: ${rs(totals(q.data).total)}. I am attaching the PDF.`;
 const b="border border-[#1d1715] px-4 py-2";
 return <div className="my-4 flex flex-wrap gap-3"><button className={b} onClick={async()=>(await build(q)).save(name)}>Download PDF</button>
  <button className={b} onClick={async()=>{const w=window.open("","_blank");const url=String((await build(q)).output("bloburl"));if(w)w.location.href=url}}>Preview {q.invoice?"invoice":"quotation"}</button>
  <a className={b} target="_blank" rel="noreferrer" href={`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`} onClick={()=>{logShare(q.id,phone)}}>Share on WhatsApp</a></div>}
