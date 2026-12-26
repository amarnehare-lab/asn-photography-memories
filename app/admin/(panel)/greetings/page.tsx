import Link from "next/link";
import {Greetings} from "@/components/Greetings";
export default function Page(){return <><h1 className="serif text-4xl">Birthdays and anniversaries</h1><nav className="mt-4 flex flex-wrap gap-4 underline"><Link href="/admin/greetings/clients">Client dates and consent</Link><Link href="/admin/greetings/templates">Message templates</Link><Link href="/admin/greetings/history">WhatsApp history</Link></nav><Greetings/></>}
