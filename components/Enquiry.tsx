"use client";
import {useState} from "react";
import {waLink} from "@/lib/content";
export function Enquiry(){
 const [link,setLink]=useState("");
 function send(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();
 const formData = new FormData(e.currentTarget);
const d: Record<string, string> = {};
formData.forEach((value, key) => {
  d[key] = String(value);
});
  fetch("/api/enquiries",{method:"POST",body:JSON.stringify(d)}).catch(()=>{});
  setLink(waLink(`Enquiry from ${d.name}\nPhone: ${d.phone}\nDate: ${d.date}\nVenue: ${d.venue}\n${d.message}`));
 }
 const field="w-full border-b border-[#1d1715]/30 bg-transparent py-3 outline-none focus:border-[#5a3a2a]";
 return <form onSubmit={send} onChange={()=>setLink("")} className="mx-auto grid max-w-2xl gap-5 md:grid-cols-2">
  <input className={field} name="name" placeholder="Your name" required/><input className={field} name="phone" type="tel" placeholder="Phone number" required/>
  <input className={field} name="date" type="date" aria-label="Wedding date"/><input className={field} name="venue" placeholder="Venue and city"/>
  <textarea className={field+" md:col-span-2"} name="message" rows={3} placeholder="Tell us about your celebration"/>
  <button className="bg-[#5a3a2a] py-4 text-white md:col-span-2">Prepare enquiry</button>
  {link&&<a href={link} target="_blank" rel="noreferrer" className="border border-[#5a3a2a] py-4 text-center md:col-span-2">Send it on WhatsApp</a>}</form>}
