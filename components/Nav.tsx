"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {nav,waLink} from "@/lib/content";
export function Nav(){
 const [open,setOpen]=useState(false); const [scrolled,setScrolled]=useState(false);
 const path=usePathname();
 useEffect(()=>{const f=()=>setScrolled(window.scrollY>40);f();addEventListener("scroll",f,{passive:true});return()=>removeEventListener("scroll",f)},[]);
 if(path.startsWith("/admin")) return null;
 const solid=scrolled||open||path!=="/";
 const links=nav.map(([l,h])=><Link key={l} href={h} target={h.startsWith("http")?"_blank":undefined} onClick={()=>setOpen(false)} className="py-3 text-xs tracking-widest hover:text-[#a8845f] xl:py-0">{l}</Link>);
 return <header className={"fixed inset-x-0 top-0 z-30 transition-colors duration-500 "+(solid?"bg-[#fbfaf8] text-[#1d1715] shadow-sm":"text-white")}>
  <div className="flex items-center justify-between gap-3 px-4 py-4 md:px-10"><Link href="/" className="serif text-base leading-tight sm:text-xl">ASN Photography Memories</Link>
  <nav className="hidden gap-6 xl:flex">{links}</nav>
  <div className="flex shrink-0 items-center gap-3"><a href={waLink()} target="_blank" rel="noreferrer" aria-label="WhatsApp enquiry" className="border border-current px-3 py-2 text-xs">WhatsApp<span className="hidden sm:inline"> Enquiry</span></a>
  <button className="p-1 text-2xl xl:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?"✕":"☰"}</button></div></div>
  {open&&<nav className="flex max-h-[75vh] flex-col items-center overflow-y-auto pb-6 xl:hidden">{links}</nav>}</header>}
