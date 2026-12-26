"use client";
import {useEffect,useRef} from "react";
import {motion} from "framer-motion";
export function Hero(){
 const ref=useRef<HTMLVideoElement>(null);
 // iOS only autoplays when the muted property is set before play()
 useEffect(()=>{const v=ref.current;if(v){v.muted=true;v.play().catch(()=>{})}},[]);
 return <section id="top" className="relative flex h-screen min-h-[560px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#a8876c] via-[#4a3026] to-[#140e0b] text-center text-white" style={{height:"100svh"}}>
  <video ref={ref} className="pointer-events-none absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" poster={(globalThis as {M?:Record<string,string>}).M?.["/media/hero.webp"]??"/media/hero.webp"} src={process.env.NEXT_PUBLIC_HERO_VIDEO_URL||"/media/hero.mp4"}/>
  <div className="absolute inset-0 bg-black/35"/>
  <motion.div className="relative px-5" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:1.4}}>
   <p className="serif text-xl text-[#ead9c4] md:text-2xl">ASN Photography Memories</p>
   <h1 className="serif mx-auto mt-4 max-w-4xl text-5xl font-light leading-tight md:text-8xl">Capturing Your Precious Moments</h1>
   <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"><a href="#work" className="w-60 bg-[#fbfaf8] py-4 text-[#1d1715]">Explore Our Work</a><a href="#booking" className="w-60 border border-white py-4">Book Your Event</a></div></motion.div></section>}
