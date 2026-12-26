"use client";
import Link from "next/link";
import {Photo} from "@/components/ui";
import {stories} from "@/lib/content";
export function Story({slug}:{slug:string}){
 const s=stories.find(x=>x.slug===slug)??stories[0];
 return <main className="px-5 pb-20 pt-24 md:px-12"><h1 className="serif text-center text-5xl">{s.couple}</h1><p className="mt-2 text-center">{s.place}</p><p className="serif mx-auto my-10 max-w-2xl text-2xl">{s.text}</p>
  <div className="grid gap-4 md:grid-cols-2">{Array.from({length:s.photos},(_,i)=>i+1).map(n=><Photo key={n} src={`/media/stories/${s.slug}-${n}.webp`} label={s.couple} className="aspect-[4/5]"/>)}</div>
  <p className="mt-10 text-center"><Link className="underline" href="/#stories">Back to stories</Link></p></main>}
