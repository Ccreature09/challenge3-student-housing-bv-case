"use client";

import { Suspense, useCallback } from "react";
import { useParams } from "next/navigation";
import { deleteComplaint, getAllComplaints, updateComplaint } from "@/app/actions/complaints";
import { MaintenanceBoard } from "@/components/admin/maintenance-board";

/**
 * Ele's admin complaints page (Submitted / In progress / Resolved counters,
 * a table of complaints and "Edit status"), now reading and saving real data.
 */
function Complaints() {
  const adminId = useParams<{ "admin-id": string }>()["admin-id"];
  const load = useCallback(async () => {
    const result = await getAllComplaints(adminId);
    return result.ok ? { ok: true as const, data: { scopeTitle: null, requests: result.data } } : result;
  }, [adminId]);
  const update = useCallback(
    (id: string, input: { status: string; response: string }) => updateComplaint(adminId, id, input),
    [adminId],
  );
  const remove = useCallback((id: string) => deleteComplaint(adminId, id), [adminId]);
  return (
    <MaintenanceBoard
      kind="complaint"
      title={() => "Complaints"}
      load={load}
      onUpdate={update}
      onDelete={remove}
      showHouse
      backHref={`/admin-dashboard/${adminId}/home`}
      backLabel="Back to dashboard"
    />
  );
}

export default function ComplaintsPage() {
  return (
    <Suspense fallback={null}>
      <Complaints />
    </Suspense>
  );
}
