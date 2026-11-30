"use client";

import { Suspense, useCallback, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getMyComplaints } from "@/app/actions/complaints";
import { buttonVariants } from "@/components/ui/button";
import { statusPill } from "@/components/admin/maintenance-board";
import { formatDate, useActionData } from "@/components/admin/use-action";

/** Ele's "My Complaints" page: the tenant's complaints and their status, from the database. */
function ViewComplaints() {
  const houseId = useParams<{ house_id: string }>().house_id;
  const load = useCallback(() => getMyComplaints(houseId), [houseId]);
  const { data, error, loading } = useActionData(load);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = data?.find((complaint) => complaint.id === selectedId) ?? null;

  return (
    <main className="flex-1 space-y-6 px-8 py-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-primary">My Complaints</h1>
          <p className="text-sm text-muted-foreground">
            Only you and the housing office can see your complaints.
          </p>
        </div>
        <Link
          href={`/tenant-dashboard/${houseId}/complaints/create-complaints`}
          className={buttonVariants({ className: "h-11 rounded-xl px-6" })}
        >
          Create Complaint
        </Link>
      </div>

      {error && <p role="alert" className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}

      <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
        <table className="w-full min-w-max table-auto text-left text-sm">
          <thead className="bg-accent/50 text-xs text-primary">
            <tr>
              {["#", "Complaint", "Location", "Submitted", "Status"].map((heading) => (
                <th key={heading} className="border-b border-border p-4 font-semibold">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr><td colSpan={5} className="p-4 text-muted-foreground">Loading your complaints…</td></tr>
            )}
            {data?.length === 0 && (
              <tr><td colSpan={5} className="p-4 text-muted-foreground">You have not filed any complaints.</td></tr>
            )}
            {data?.map((complaint, index) => (
              <tr
                key={complaint.id}
                tabIndex={0}
                onClick={() => setSelectedId(selectedId === complaint.id ? null : complaint.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") setSelectedId(selectedId === complaint.id ? null : complaint.id);
                }}
                aria-selected={selectedId === complaint.id}
                className="cursor-pointer border-b border-border last:border-b-0 hover:bg-accent/40"
              >
                <td className="p-4">{index + 1}</td>
                <td className="p-4 font-medium">{complaint.title}</td>
                <td className="p-4">{complaint.location}</td>
                <td className="p-4">{formatDate(complaint.submittedAt)}</td>
                <td className="p-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusPill[complaint.status]}`}>{complaint.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <section aria-labelledby="complaint-detail" className="space-y-3 rounded-2xl border-2 border-border bg-card p-6">
          <h2 id="complaint-detail" className="text-lg font-semibold text-primary">{selected.title}</h2>
          <p className="text-sm whitespace-pre-wrap">{selected.description}</p>
          <div className="rounded-xl border border-border bg-background p-4">
            <p className="text-xs font-semibold text-muted-foreground uppercase">Response from the housing office</p>
            <p className="mt-1 text-sm whitespace-pre-wrap">{selected.response || "No response yet."}</p>
          </div>
          {selected.photoUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={selected.photoUrl} alt={`Photo for ${selected.title}`} className="max-h-72 rounded-xl border border-border object-contain" />
          )}
        </section>
      )}
    </main>
  );
}

export default function ViewComplaintsPage() {
  return (
    <Suspense fallback={null}>
      <ViewComplaints />
    </Suspense>
  );
}
