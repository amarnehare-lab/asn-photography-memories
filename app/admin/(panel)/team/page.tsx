import { requireUser } from "@/lib/supabase/server";
import { saveTeamAssignments } from "./actions";

const ROLES = ["Traditional Photographer", "Traditional Videographer", "Cinematographer", "Candid Photographer", "Reel Content Creator", "Assistant"];
type Member = { id: string; name: string; job: string; phone: string | null };
type Assignment = { booking_id: string; team_member_id: string; job: string };

export default async function TeamPage() {
  const { s, role } = await requireUser();
  const [{ data: members, error: memberError }, { data: bookings, error: bookingError }, { data: assignments, error: assignmentError }] = await Promise.all([
    s.from("team_members").select("id,name,job,phone").order("name"),
    s.from("bookings").select("id,title,event_date,venue,status,clients(name)").in("status", ["tentative", "confirmed"]).order("event_date"),
    s.from("booking_team_assignments").select("booking_id,team_member_id,job"),
  ]);
  const error = memberError || bookingError || assignmentError;
  if (error) return <><h1 className="serif text-4xl">Shooting Team</h1><p className="mt-4 rounded border border-amber-400 bg-amber-50 p-4">Team assignment database is not ready yet. Run the latest <code>supabase/team-assignments.sql</code> file in your Supabase SQL Editor. Details: {error.message}</p></>;
  const team = (members || []) as Member[];
  const assigned = (assignments || []) as Assignment[];
  const rows = (bookings || []) as Array<{id:string;title:string;event_date:string;venue:string|null;status:string;clients:{name:string}|{name:string}[]|null}>;
  if (role !== "admin") return <><h1 className="serif text-4xl">Shooting Team</h1><p className="mt-3">Ask an administrator to manage team assignments.</p></>;
  return <>
    <h1 className="serif text-4xl">ASN Shooting Team</h1>
    <p className="mt-2 text-sm text-black/65">Assign your ASN crew to each confirmed or upcoming booking. A booking can have multiple people in the same role.</p>
    <section className="mt-8 rounded border border-black/15 p-4">
      <h2 className="serif text-2xl">Team members</h2>
      <p className="mt-1 text-sm text-black/60">Add members using the “Add Team Member” option in the admin menu. Use one of these exact roles:</p>
      <div className="mt-3 flex flex-wrap gap-2">{ROLES.map((r)=><span key={r} className="border border-black/15 px-3 py-1 text-sm">{r}</span>)}</div>
      {!team.length && <p className="mt-4 text-sm">No team members added yet.</p>}
    </section>
    <h2 className="serif mb-4 mt-10 text-3xl">Booking team assignments</h2>
    {!rows.length && <p>No upcoming or confirmed bookings found.</p>}
    <div className="space-y-6">{rows.map((b)=>{
      const client = Array.isArray(b.clients) ? b.clients[0]?.name : b.clients?.name;
      return <form key={b.id} action={saveTeamAssignments} className="rounded border border-black/15 bg-white p-4">
        <input type="hidden" name="booking_id" value={b.id}/>
        <div className="flex flex-wrap items-start justify-between gap-2"><div><h3 className="serif text-2xl">{b.title}</h3><p className="text-sm">{client || "Client"} · {b.event_date}{b.venue ? ` · ${b.venue}` : ""}</p></div><span className="text-xs uppercase tracking-wider">{b.status}</span></div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{ROLES.map((job)=>{
          const chosen = assigned.filter(a=>a.booking_id===b.id && a.job===job).map(a=>a.team_member_id);
          const options = team.filter(m=>m.job===job);
          return <fieldset key={job} className="min-w-0 border border-black/10 p-3"><legend className="px-1 text-sm">{job}</legend>
            {options.length ? <div className="max-h-36 space-y-2 overflow-y-auto">{options.map(m=><label key={m.id} className="flex items-center gap-2 text-sm"><input type="checkbox" name={`member:${job}`} value={m.id} defaultChecked={chosen.includes(m.id)}/><span>{m.name}{m.phone ? ` · ${m.phone}` : ""}</span></label>)}</div> : <p className="text-xs text-black/50">No members added for this role.</p>}
          </fieldset>;
        })}</div>
        <div className="mt-4 flex justify-end"><button className="bg-[#1d1715] px-5 py-2 text-sm text-white">Save Team Assignment</button></div>
      </form>;
    })}</div>
  </>;
}
