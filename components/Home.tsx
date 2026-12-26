"use client";
import {useState} from "react";
import Link from "next/link";
import {Hero} from "@/components/Hero";
import {Photo,Section} from "@/components/ui";
import {Enquiry} from "@/components/Enquiry";
import {stories,films,services,team,awards,quotes,faqs,waLink,nav} from "@/lib/content";
export function Home(){
 const [film,setFilm]=useState<number|null>(null);
 return <main>
  <Hero/>
  <Section id="about" title="Moments, remembered beautifully" className="bg-white"><div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2"><Photo src="/media/about.webp" label="Studio portrait" className="aspect-[4/5]"/><p className="serif text-2xl leading-relaxed">ASN Photography Memories is a Nagpur studio for weddings and pre-wedding shoots. We capture your best memories, from the quiet rituals to the loudest dance floor.</p></div></Section>
  <Section id="stories" title="Featured wedding stories"><div className="space-y-16">{stories.map((s,i)=><div key={s.slug} className="grid items-center gap-6 md:grid-cols-5">
   <Photo src={`/media/stories/${s.slug}.webp`} label={s.couple} className={"aspect-[4/3] md:col-span-3 "+(i%2?"md:order-2":"")}/>
   <div className="md:col-span-2 md:px-8"><h3 className="serif text-3xl">{s.couple}</h3><p className="my-3 text-sm">{s.place}</p><p className="mb-5">{s.text}</p><Link className="underline underline-offset-4" href={"/stories/"+s.slug}>Read their story</Link></div></div>)}</div></Section>
  <Section id="work" title="Our photography work"><div className="columns-2 gap-3 md:columns-3">{["Bride portraits","Wedding rituals","Couple portraits","Haldi and mehendi","Family moments","Pre-wedding"].map((l,i)=><Photo key={l} src={`/media/work/${i+1}.webp`} label={l} className={"mb-3 break-inside-avoid "+(i%2?"aspect-square":"aspect-[3/4]")}/>)}</div></Section>
  <Section id="films" title="Cinematic wedding films" className="bg-white"><div className="grid gap-4 md:grid-cols-3">{films.map((f,i)=><button key={f} onClick={()=>setFilm(i)} aria-label={"Play "+f}><Photo src={`/media/films/${i+1}.webp`} label={f} className="aspect-video"/><span className="mt-2 block">▶ {f}</span></button>)}</div></Section>
  <Section id="services" title="Services"><div className="mx-auto max-w-3xl divide-y divide-black/15">{services.map(([n,d])=><div key={n} className="grid gap-2 py-6 md:grid-cols-2"><h3 className="serif text-2xl">{n}</h3><p>{d}</p></div>)}</div></Section>
  <Section id="team" title="About our team" className="bg-white"><div className="mx-auto max-w-2xl text-center"><Photo src="/media/team.webp" label="The ASN Photography Memories team" className="aspect-[2/3]"/><p className="mt-4">The crew behind your photographs and films.</p></div></Section>
  {awards.length>0&&<Section id="awards" title="Awards and recognition" className="text-center"><div className="grid gap-4 md:grid-cols-3">{awards.map((a,i)=><p key={i} className="border-y border-black/20 py-8">{a}</p>)}</div></Section>}
  {quotes.length>0&&<Section id="testimonials" title="Kind words" className="bg-[#1d1715] text-white"><div className="mx-auto grid max-w-4xl gap-10 text-center md:grid-cols-2">{quotes.map(([q,n],i)=><blockquote key={i} className="serif text-2xl">{q}<footer className="mt-3 text-sm">{n}</footer></blockquote>)}</div></Section>}
  <Section id="faq" title="Questions couples ask"><div className="mx-auto max-w-2xl">{faqs.map(([q,a])=><details key={q} className="border-b border-black/15 py-5"><summary className="serif cursor-pointer text-xl">{q}</summary><p className="pt-3">{a}</p></details>)}</div></Section>
  <Section id="academy" title="ASN Academy" className="bg-white"><div className="mx-auto max-w-xl text-center"><p className="serif text-2xl">Interested in learning photography or filmmaking with us?</p><a className="mt-6 inline-block border border-[#1d1715] px-8 py-3" target="_blank" rel="noreferrer" href={waLink("Hello ASN, please share details about the Academy.")}>Ask about the Academy</a></div></Section>
  <Section id="booking" title="Book your date"><Enquiry/></Section>
  <Section id="contact" title="Contact" className="bg-white"><p className="text-center">ASN Photography Memories, Nagpur<br/><a className="underline" href="tel:+919049663755">Call 9049663755</a><br/><a className="underline" target="_blank" rel="noreferrer" href={waLink()}>Message us on WhatsApp</a></p></Section>
  <footer className="bg-[#1d1715] px-5 pb-28 pt-16 text-center text-[#fbfaf8]"><p className="serif text-3xl">ASN Photography Memories</p><p className="mt-2 text-[#c8ad8d]">Wedding photography and films, Nagpur</p><nav className="my-8 flex flex-wrap justify-center gap-5 text-xs tracking-widest">{nav.map(([l,h])=><Link key={l} href={h}>{l}</Link>)}</nav><p><a href="tel:+919049663755">Call 9049663755</a></p><p className="mt-8 text-xs tracking-wide text-white/60">Designed &amp; Developed by ASN Media Nagpur</p></footer>
  <a href={waLink()} target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 z-20 rounded-full bg-[#146c43] px-5 py-3 text-white">WhatsApp</a>
  {film!==null&&<div role="dialog" aria-label={films[film]} className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-4 bg-black/95 p-5 text-white"><video className="max-h-[75vh] w-full" controls autoPlay src={`/media/films/${film+1}.mp4`}/><p>{films[film]}: this film will be added soon</p><button className="border px-6 py-2" onClick={()=>setFilm(null)}>Close</button></div>}
 </main>}
