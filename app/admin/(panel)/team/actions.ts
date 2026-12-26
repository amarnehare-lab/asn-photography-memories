"use server";
import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/supabase/server";

const ROLES = ["Traditional Photographer", "Traditional Videographer", "Cinematographer", "Candid Photographer", "Reel Content Creator", "Assistant"];

export async function saveTeamAssignments(formData: FormData) {
  const { s, role } = await requireUser();
  if (role !== "admin") throw new Error("Only an admin can assign the shooting team.");
  const bookingId = String(formData.get("booking_id") || "");
  if (!bookingId) throw new Error("Booking is required.");

  for (const job of ROLES) {
    const selected = formData.getAll(`member:${job}`).map(String).filter(Boolean);
    const { error: deleteError } = await s.from("booking_team_assignments").delete().eq("booking_id", bookingId).eq("job", job);
    if (deleteError) throw new Error(deleteError.message);
    if (selected.length) {
      const rows = selected.map((team_member_id) => ({ booking_id: bookingId, team_member_id, job }));
      const { error } = await s.from("booking_team_assignments").insert(rows);
      if (error) throw new Error(error.message);
    }
  }
  revalidatePath("/admin/team");
  revalidatePath("/admin");
}
