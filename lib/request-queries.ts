import "server-only";

import { desc, eq, sql, type SQL } from "drizzle-orm";
import { db } from "@/db";
import { UserError } from "@/lib/action-result";
import { houses, maintenanceOrComplaints, rooms, users } from "@/supabase/migrations/schema";

// Shared by maintenance requests and complaints: both live in
// MAINTENANCE_OR_COMPLAINTS (column "type" tells them apart) and share
// statuses, the landlord's reply and the optional photo.

export const REQUEST_STATUSES = ["Submitted", "In progress", "Resolved"] as const;
export type MaintenanceStatus = (typeof REQUEST_STATUSES)[number];
export type MaintenanceFilter = "All" | MaintenanceStatus;
/** house = the house's shared spaces (kitchen, living room, ...); room = one room. */
export type MaintenanceScope = "house" | "room";

export type MaintenanceRequestDTO = {
  id: string;
  title: string;
  location: string;
  description: string;
  status: MaintenanceStatus;
  response: string;
  submittedAt: string;
  updatedAt: string | null;
  resolvedAt: string | null;
  hasPhoto: boolean;
  photoUrl: string | null;
  submittedBy: { id: string; name: string } | null;
  /** True when the signed-in tenant submitted it (and may cancel it while Submitted). */
  mine: boolean;
  houseId: string | null;
  houseName: string | null;
  roomId: string | null;
  roomNumber: number | null;
};


/** Rows of MAINTENANCE_OR_COMPLAINTS as DTOs. viewerId marks the viewer's own rows as "mine". */
export async function selectRequests(where: SQL | undefined, viewerId?: string) {
  const rows = await db
    .select({
      id: maintenanceOrComplaints.id,
      title: maintenanceOrComplaints.title,
      description: maintenanceOrComplaints.description,
      location: maintenanceOrComplaints.location,
      status: maintenanceOrComplaints.status,
      response: maintenanceOrComplaints.response,
      createdAt: maintenanceOrComplaints.createdAt,
      updatedAt: maintenanceOrComplaints.updatedAt,
      resolvedAt: maintenanceOrComplaints.resolvedAt,
      hasPhoto: sql<boolean>`${maintenanceOrComplaints.photo} IS NOT NULL`,
      submittedBy: maintenanceOrComplaints.submittedBy,
      firstName: users.firstName,
      lastName: users.lastName,
      houseId: maintenanceOrComplaints.houseId,
      street: houses.street,
      houseNumber: houses.houseNumber,
      roomId: maintenanceOrComplaints.roomId,
      roomNumber: rooms.roomNumber,
    })
    .from(maintenanceOrComplaints)
    .leftJoin(users, eq(users.id, maintenanceOrComplaints.submittedBy))
    .leftJoin(houses, eq(houses.id, maintenanceOrComplaints.houseId))
    .leftJoin(rooms, eq(rooms.id, maintenanceOrComplaints.roomId))
    .where(where)
    .orderBy(desc(maintenanceOrComplaints.createdAt));

  return rows.map<MaintenanceRequestDTO>((row) => ({
    id: row.id,
    title: row.title?.trim() || "Untitled request",
    location: row.location ?? (row.roomNumber !== null ? `Room ${row.roomNumber}` : "Shared space"),
    description: row.description ?? "",
    status: (REQUEST_STATUSES as readonly string[]).includes(row.status ?? "")
      ? (row.status as MaintenanceStatus)
      : "Submitted",
    response: row.response ?? "",
    submittedAt: row.createdAt,
    updatedAt: row.updatedAt,
    resolvedAt: row.resolvedAt,
    hasPhoto: row.hasPhoto,
    photoUrl: row.hasPhoto ? `/api/maintenance/${row.id}/photo` : null,
    submittedBy: row.submittedBy
      ? { id: row.submittedBy, name: row.firstName ? `${row.firstName} ${row.lastName}` : "Unknown" }
      : null,
    mine: Boolean(viewerId && row.submittedBy === viewerId),
    houseId: row.houseId,
    houseName: row.houseId ? `${row.street ?? ""} ${row.houseNumber ?? ""}`.trim() : null,
    roomId: row.roomId,
    roomNumber: row.roomNumber,
  }));
}


const IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

/** The optional "photo" file of a form, checked for type and size. */
export async function readPhoto(form: FormData): Promise<Buffer | null> {
  const file = form.get("photo");
  if (!(file instanceof File) || file.size === 0) return null;
  if (!IMAGE_TYPES.has(file.type)) throw new UserError("The photo must be a JPEG, PNG, WebP or GIF image.");
  if (file.size > MAX_PHOTO_BYTES) throw new UserError("The photo must be 5 MB or smaller.");
  return Buffer.from(await file.arrayBuffer());
}

