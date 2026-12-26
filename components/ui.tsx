"use client";
import {motion} from "framer-motion";
export function Reveal({children,className=""}:{children:React.ReactNode;className?:string}){
 return <motion.div className={className} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.9}}>{children}</motion.div>}
export function Photo({src,label,className=""}:{src:string;label:string;className?:string}){
 const url=(globalThis as {M?:Record<string,string>}).M?.[src]??src;
 return <div className={"relative overflow-hidden bg-[#d9cbbc] "+className}><img src={url} alt={label} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" style={{objectPosition:"50% 30%"}}/></div>}
export function Section({id,title,children,className=""}:{id:string;title:string;children:React.ReactNode;className?:string}){
 return <section id={id} className={"scroll-mt-16 px-5 py-20 md:px-12 md:py-32 "+className}><Reveal><h2 className="serif mb-12 text-center text-4xl font-light md:text-6xl">{title}</h2>{children}</Reveal></section>}
