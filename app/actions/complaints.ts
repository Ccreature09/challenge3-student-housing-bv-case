"use server";

import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { getAuthenticatedProfile, requireAdmin } from "@/lib/server-auth";
import { runAction, UserError } from "@/lib/action-result";
import { oneOf, requireUuid, text } from "@/lib/validation";
import { readPhoto, REQUEST_STATUSES, selectRequests } from "@/lib/request-queries";
import { maintenanceOrComplaints, roomAssignments, rooms } from "@/supabase/migrations/schema";

// Complaints (noise, parties, problems with flatmates or the property).
// Stored in MAINTENANCE_OR_COMPLAINTS with type "complaint". A complaint is
// private between the tenant who filed it and the housing office.

const TYPE = "complaint";

async function requireTenant(houseId: string) {
  requireUuid(houseId, "house");
  const profile = await getAuthenticatedProfile();
  if (profile.role !== "tenant") throw new UserError("Only tenants can file complaints.");
  const [tenancy] = await db
    .select({ roomId: rooms.id })
    .from(roomAssignments)
    .innerJoin(rooms, eq(rooms.id, roomAssignments.roomId))
    .where(
      and(
        eq(roomAssignments.studentId, profile.id),
        eq(rooms.houseId, houseId),
        sql`${roomAssignments.startDate} <= CURRENT_DATE AND (${roomAssignments.endDate} IS NULL OR ${roomAssignments.endDate} >= CURRENT_DATE)`,
      ),
    )
    .limit(1);
  if (!tenancy) throw new UserError("You do not live in this accommodation.");
  return profile;
}

/** The complaints the signed-in tenant filed for this house. */
export async function getMyComplaints(houseId: string) {
  return runAction(async () => {
    const profile = await requireTenant(houseId);
    return selectRequests(
      and(
        eq(maintenanceOrComplaints.type, TYPE),
        eq(maintenanceOrComplaints.houseId, houseId),
        eq(maintenanceOrComplaints.submittedBy, profile.id),
      ),
      profile.id,
    );
  });
}

/** FormData fields: title, location, description, photo (optional image file). */
export async function createComplaint(houseId: string, form: FormData) {
  return runAction(async () => {
    const profile = await requireTenant(houseId);
    const photo = await readPhoto(form);
    await db.insert(maintenanceOrComplaints).values({
      houseId,
      title: text(form.get("title"), "Title", 150),
      location: text(form.get("location"), "Location", 150),
      description: text(form.get("description"), "Description", 4000),
      photo,
      status: "Submitted",
      type: TYPE,
      submittedBy: profile.id,
      updatedAt: new Date().toISOString(),
    });
    return null;
  });
}

/** All complaints, across every accommodation, for the landlord. */
export async function getAllComplaints(adminId: string) {
  return runAction(async () => {
    await requireAdmin(adminId);
    return selectRequests(eq(maintenanceOrComplaints.type, TYPE));
  });
}

export async function updateComplaint(adminId: string, complaintId: string, input: { status: string; response: string }) {
  return runAction(async () => {
    await requireAdmin(adminId);
    requireUuid(complaintId, "complaint");
    const status = oneOf(input.status, REQUEST_STATUSES, "status");
    const now = new Date().toISOString();
    const updated = await db
      .update(maintenanceOrComplaints)
      .set({
        status,
        response: text(input.response, "Response", 2000, { optional: true }),
        updatedAt: now,
        resolvedAt: status === "Resolved" ? now : null,
      })
      .where(and(eq(maintenanceOrComplaints.id, complaintId), eq(maintenanceOrComplaints.type, TYPE)))
      .returning({ id: maintenanceOrComplaints.id });
    if (updated.length === 0) throw new UserError("This complaint no longer exists.");
    return null;
  });
}

export async function deleteComplaint(adminId: string, complaintId: string) {
  return runAction(async () => {
    await requireAdmin(adminId);
    requireUuid(complaintId, "complaint");
    const deleted = await db
      .delete(maintenanceOrComplaints)
      .where(and(eq(maintenanceOrComplaints.id, complaintId), eq(maintenanceOrComplaints.type, TYPE)))
      .returning({ id: maintenanceOrComplaints.id });
    if (deleted.length === 0) throw new UserError("This complaint no longer exists.");
    return null;
  });
}
