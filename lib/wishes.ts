export type Client={id:string;name:string;phone:string;birthday:string|null;partner_name:string|null;partner_phone:string|null;partner_birthday:string|null;wedding_date:string|null;wa_consent:boolean};
export type Wish={client:Client;kind:"birthday"|"anniversary";person:string;phone:string;days:number};
export const istNow=()=>{const s=new Date().toLocaleString("sv-SE",{timeZone:"Asia/Kolkata"});return {date:s.slice(0,10),time:s.slice(11,16)}};
export function phoneNo(p:string){const n=p.replace(/\D/g,"").replace(/^0/,"");return n.length===10?"91"+n:n}
export function wishes(clients:Client[],today=istNow().date):Wish[]{
 const t=Date.parse(today),year=Number(today.slice(0,4));
 const days=(d:string)=>{const [,m,day]=d.split("-").map(Number);let n=Date.UTC(year,m-1,day);if(n<t)n=Date.UTC(year+1,m-1,day);return (n-t)/864e5};
 return clients.flatMap(client=>{
  const out:Wish[]=[]; const add=(kind:Wish["kind"],date:string|null,person:string|null,phone:string|null)=>{if(date&&person&&phone)out.push({client,kind,person,phone:phoneNo(phone),days:days(date)})};
  add("birthday",client.birthday,client.name,client.phone);
  add("birthday",client.partner_birthday,client.partner_name,client.partner_phone);
  if(client.wedding_date&&client.wedding_date.slice(0,4)<today.slice(0,4)){
   const both=client.partner_name?`${client.name} & ${client.partner_name}`:client.name;
   add("anniversary",client.wedding_date,both,client.phone);
   if(client.partner_phone&&phoneNo(client.partner_phone)!==phoneNo(client.phone)) add("anniversary",client.wedding_date,both,client.partner_phone);
  }
  return out;
 }).sort((a,b)=>a.days-b.days);
}
