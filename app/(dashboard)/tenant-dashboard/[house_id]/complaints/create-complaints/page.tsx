"use client"; // allows for use of event handlers

import { Suspense, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const fieldClass =
  "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm leading-tight text-foreground focus:border-ring focus:ring-2 focus:ring-ring/30 focus:outline-none";

/** Ele's complaint form: title, location, description and an optional photo, saved to the database. */
function CreateComplaints() {
  const houseId = useParams<{ house_id: string }>().house_id;
  const router = useRouter();
  const listUrl = `/tenant-dashboard/${houseId}/complaints`;
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function formSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stops the page from refreshing on submit
    setSubmitting(true);
    setError("");
    // FormData carries the text fields and the photo file to the server action.
    const result = await createComplaint(
      houseId,
      new FormData(event.currentTarget),
    );
    setSubmitting(false);
    if (!result.ok) return setError(result.error);
    router.push(listUrl);
  }

  return (
    <main className="flex-1 px-8 py-6">
      <div className="mb-6 flex items-center gap-3">
        <Link
          href={listUrl}
          aria-label="Back to my complaints"
          className="rounded-lg p-2 text-primary hover:bg-accent"
        >
          <ChevronLeft className="size-5" />
        </Link>
        <h1 className="text-2xl font-bold text-primary">Create Complaint</h1>
      </div>

      <form
        onSubmit={formSubmit}
        className="max-w-xl space-y-5 rounded-2xl border border-border bg-card p-8 shadow-sm"
      >
        {error && (
          <p
            role="alert"
            className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            {error}
          </p>
        )}

        <label className="block text-sm font-semibold">
          Title
          <input
            name="title"
            type="text"
            required
            maxLength={150}
            placeholder="Enter a Complaint title"
            className={`${fieldClass} mt-2`}
          />
        </label>

        <label className="block text-sm font-semibold">
          Location
          <input
            name="location"
            type="text"
            required
            maxLength={150}
            placeholder="Enter the Building and Building Number"
            className={`${fieldClass} mt-2`}
          />
        </label>

        <label className="block text-sm font-semibold">
          Description
          <textarea
            name="description"
            required
            rows={5}
            maxLength={4000}
            placeholder="Describe your Complaint"
            className={`${fieldClass} mt-2`}
          />
        </label>

        <div className="space-y-2">
          <label htmlFor="imageUpload" className="block text-sm font-semibold">
            Photo (optional)
          </label>
          <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/photo.webp" alt="" className="size-16" />
            {/* A file input cannot be controlled by React state; the file is read from FormData on submit. */}
            <input
              id="imageUpload"
              name="photo"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="text-sm file:mr-3 file:rounded-lg file:border file:border-input file:bg-background file:px-3 file:py-1.5 file:text-sm"
            />
          </div>
          <p className="text-xs text-muted-foreground">
            JPEG, PNG, WebP or GIF, up to 5 MB.
          </p>
        </div>

        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={submitting}
            className="h-11 rounded-xl px-6"
          >
            {submitting ? "Submitting…" : "Submit Complaint"}
          </Button>
        </div>
      </form>
    </main>
  );
}

export default function CreateComplaintsPage() {
  return (
    <Suspense fallback={null}>
      <CreateComplaints />
    </Suspense>
  );
}
