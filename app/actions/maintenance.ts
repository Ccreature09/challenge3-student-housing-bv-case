"use server";

import { and, eq, isNull, sql } from "drizzle-orm";
import { db } from "@/db";
import { getAuthenticatedProfile, requireAdmin } from "@/lib/server-auth";
import { runAction, UserError } from "@/lib/action-result";
import { oneOf, requireUuid, text } from "@/lib/validation";
import { maintenanceOrComplaints, roomAssignments, rooms, users } from "@/supabase/migrations/schema";
import { readPhoto, REQUEST_STATUSES as STATUSES, selectRequests, type MaintenanceScope } from "@/lib/request-queries";

// Maintenance & repairs. Tenants report problems (optionally with a photo) for
// their room or for the shared spaces of their house; the landlord follows them
// up by changing the status and replying. Landlords do not create requests.

export type {
  MaintenanceStatus,
  MaintenanceFilter,
  MaintenanceScope,
  MaintenanceRequestDTO,
} from "@/lib/request-queries";

const TYPE = "maintenance";

const activeAssignment = sql`${roomAssignments.startDate} <= CURRENT_DATE AND (${roomAssignments.endDate} IS NULL OR ${roomAssignments.endDate} >= CURRENT_DATE)`;

/** The signed-in tenant's current room, which must be in this house. */
async function requireTenant(houseId: string) {
  requireUuid(houseId, "house");
  const profile = await getAuthenticatedProfile();
  if (profile.role !== "tenant") throw new UserError("Only tenants can report maintenance problems.");
  const [room] = await db
    .select({ roomId: rooms.id, roomNumber: rooms.roomNumber })
    .from(roomAssignments)
    .innerJoin(rooms, eq(rooms.id, roomAssignments.roomId))
    .where(and(eq(roomAssignments.studentId, profile.id), eq(rooms.houseId, houseId), activeAssignment))
    .limit(1);
  if (!room) throw new UserError("You do not live in this accommodation.");
  return { profile, ...room };
}

function scopeWhere(houseId: string, roomId: string | null) {
  return and(
    eq(maintenanceOrComplaints.type, TYPE),
    eq(maintenanceOrComplaints.houseId, houseId),
    roomId === null ? isNull(maintenanceOrComplaints.roomId) : eq(maintenanceOrComplaints.roomId, roomId),
  );
}

// ---------------------------------------------------------------------------
// Tenant
// ---------------------------------------------------------------------------

/**
 * Requests a tenant can see: scope "house" = all shared-space requests of their
 * house (housemates see each other's), scope "room" = the requests for their room.
 */
export async function getTenantMaintenanceRequests(houseId: string, scope: MaintenanceScope) {
  return runAction(async () => {
    const tenant = await requireTenant(houseId);
    const roomId = oneOf(scope, ["house", "room"] as const, "scope") === "room" ? tenant.roomId : null;
    return {
      roomNumber: tenant.roomNumber,
      requests: await selectRequests(scopeWhere(houseId, roomId), tenant.profile.id),
    };
  });
}

/** FormData fields: scope ("house" | "room"), title, location, description, photo (optional file). */
export async function createMaintenanceRequest(houseId: string, form: FormData) {
  return runAction(async () => {
    const tenant = await requireTenant(houseId);
    const scope = oneOf(form.get("scope"), ["house", "room"] as const, "place");
    const photo = await readPhoto(form);
    const now = new Date().toISOString();
    await db.insert(maintenanceOrComplaints).values({
      houseId,
      roomId: scope === "room" ? tenant.roomId : null,
      title: text(form.get("title"), "Title", 150),
      location: text(form.get("location"), "Location", 150),
      description: text(form.get("description"), "Description", 4000),
      photo,
      status: "Submitted",
      type: TYPE,
      submittedBy: tenant.profile.id,
      updatedAt: now,
    });
    return null;
  });
}

/** A tenant may withdraw their own request while nobody has picked it up yet. */
export async function deleteTenantMaintenanceRequest(houseId: string, requestId: string) {
  return runAction(async () => {
    const tenant = await requireTenant(houseId);
    requireUuid(requestId, "request");
    const deleted = await db
      .delete(maintenanceOrComplaints)
      .where(
        and(
          eq(maintenanceOrComplaints.id, requestId),
          eq(maintenanceOrComplaints.houseId, houseId),
          eq(maintenanceOrComplaints.submittedBy, tenant.profile.id),
          eq(maintenanceOrComplaints.status, "Submitted"),
        ),
      )
      .returning({ id: maintenanceOrComplaints.id });
    if (deleted.length === 0) {
      throw new UserError("Only your own requests that are still 'Submitted' can be cancelled.");
    }
    return null;
  });
}

// ---------------------------------------------------------------------------
// Landlord
// ---------------------------------------------------------------------------

/** Requests submitted by tenants. roomId null = the house's shared spaces. */
export async function getAdminMaintenanceRequests(adminId: string, houseId: string, roomId: string | null) {
  return runAction(async () => {
    await requireAdmin(adminId);
    requireUuid(houseId, "house");
    let scopeTitle = "Shared spaces";
    if (roomId !== null) {
      requireUuid(roomId, "room");
      const [room] = await db
        .select({ roomNumber: rooms.roomNumber })
        .from(rooms)
        .where(and(eq(rooms.id, roomId), eq(rooms.houseId, houseId)))
        .limit(1);
      if (!room) throw new UserError("This room does not exist in this accommodation.");
      scopeTitle = `Room ${room.roomNumber}`;
    }
    const requests = await selectRequests(and(scopeWhere(houseId, roomId), eq(users.role, "tenant")));
    return { scopeTitle, requests };
  });
}

/** All tenant requests of every house, for the landlord's overview page. */
export async function getAllMaintenanceRequests(adminId: string) {
  return runAction(async () => {
    await requireAdmin(adminId);
    return selectRequests(and(eq(maintenanceOrComplaints.type, TYPE), eq(users.role, "tenant")));
  });
}

export async function updateAdminMaintenanceRequest(
  adminId: string,
  requestId: string,
  input: { status: string; response: string },
) {
  return runAction(async () => {
    await requireAdmin(adminId);
    requireUuid(requestId, "request");
    const status = oneOf(input.status, STATUSES, "status");
    const now = new Date().toISOString();
    const updated = await db
      .update(maintenanceOrComplaints)
      .set({
        status,
        response: text(input.response, "Response", 2000, { optional: true }),
        updatedAt: now,
        resolvedAt: status === "Resolved" ? now : null,
      })
      .where(and(eq(maintenanceOrComplaints.id, requestId), eq(maintenanceOrComplaints.type, TYPE)))
      .returning({ id: maintenanceOrComplaints.id });
    if (updated.length === 0) throw new UserError("This request no longer exists.");
    return null;
  });
}

export async function deleteAdminMaintenanceRequest(adminId: string, requestId: string) {
  return runAction(async () => {
    await requireAdmin(adminId);
    requireUuid(requestId, "request");
    const deleted = await db
      .delete(maintenanceOrComplaints)
      .where(and(eq(maintenanceOrComplaints.id, requestId), eq(maintenanceOrComplaints.type, TYPE)))
      .returning({ id: maintenanceOrComplaints.id });
    if (deleted.length === 0) throw new UserError("This request no longer exists.");
    return null;
  });
}
