"use client";

import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

type Complaint = {
    id: string;
    title: string;
    location: string;
    description: string;
    photo: string | null;
    createdAt: string | null;
    status: string | null;
    response: string | null;
};

type ViewComplaintsProps = {
    houseId: string;
};

export default function ViewComplaints({ houseId }: ViewComplaintsProps) {
    const [complaints, setComplaints] = useState<Complaint[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
    const [editStatus, setEditStatus] = useState("open");
    const [adminComment, setAdminComment] = useState("");
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        async function getComplaints() {
            try {
                const response = await fetch("/api/complaints");

                if (!response.ok) {
                    throw new Error("Could not fetch complaints");
                }

                const data = await response.json();
                setComplaints(data.complaints);

            } catch (error) {
                console.error(error);

            } finally {
                setLoading(false);
            }
        }

        getComplaints();
    }, []);

    if (loading) {
        return <p>Loading...</p>;
    }

    // Complaint counters
    const totalComplaints = complaints.length;

    const resolvedComplaints = complaints.filter(
        (complaint) => complaint.status?.toLowerCase() === "resolved"
    ).length;

    const inProgressComplaints = complaints.filter(
        (complaint) => complaint.status?.toLowerCase() === "in progress"
    ).length;

    // Open the edit popup
    function openEditPopup(complaint: Complaint) {
        setSelectedComplaint(complaint);
        setEditStatus(complaint.status || "open");
        setAdminComment(complaint.response || "");
    }

    // Save complaint changes
    async function saveComplaintChanges() {
        if (!selectedComplaint) return;

        setSaving(true);

        try {
            const response = await fetch("/api/complaints", {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id: selectedComplaint.id,
                    status: editStatus,
                    response: adminComment,
                }),
            });

            if (!response.ok) {
                throw new Error("Could not update complaint");
            }

            const data = await response.json();

            setComplaints((previousComplaints) =>
                previousComplaints.map((complaint) =>
                    complaint.id === selectedComplaint.id
                        ? data.complaint
                        : complaint
                )
            );

            setSelectedComplaint(null);

        } catch (error) {
            console.error(error);
            alert("Could not update complaint.");

        } finally {
            setSaving(false);
        }
    }

    // Delete complaint
    async function deleteComplaint(id: string) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this complaint?"
        );

        if (!confirmed) return;

        try {
            const response = await fetch("/api/complaints", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ id }),
            });

            if (!response.ok) {
                throw new Error("Could not delete complaint");
            }

            setComplaints((previousComplaints) =>
                previousComplaints.filter(
                    (complaint) => complaint.id !== id
                )
            );

        } catch (error) {
            console.error(error);
            alert("Could not delete complaint.");
        }
    }

    return (
        <main className="p-8">

            <h1 className="text-2xl font-bold mb-6">
                View Complaints
            </h1>

            {/* Complaint counters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">

                <div className="bg-white shadow rounded-lg p-5">
                    <h2 className="text-gray-500">Total Complaints</h2>
                    <p className="text-3xl font-bold">{totalComplaints}</p>
                </div>

                <div className="bg-white shadow rounded-lg p-5">
                    <h2 className="text-gray-500">Resolved</h2>
                    <p className="text-3xl font-bold text-green-600">
                        {resolvedComplaints}
                    </p>
                </div>

                <div className="bg-white shadow rounded-lg p-5">
                    <h2 className="text-gray-500">In Progress</h2>
                    <p className="text-3xl font-bold text-blue-600">
                        {inProgressComplaints}
                    </p>
                </div>

            </div>

            {/* Complaints table */}
            <table className="w-full border-collapse border">

                <thead>
                    <tr className="bg-gray-200">
                        <th className="border p-3">Title</th>
                        <th className="border p-3">Location</th>
                        <th className="border p-3">Description</th>
                        <th className="border p-3">Photo</th>
                        <th className="border p-3">Created At</th>
                        <th className="border p-3">Status</th>
                        <th className="border p-3">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {complaints.map((complaint) => (
                        <tr
                            key={complaint.id}
                            className="hover:bg-gray-100 cursor-pointer"
                            onClick={() => openEditPopup(complaint)}
                        >
                            <td className="border p-3">
                                {complaint.title}
                            </td>

                            <td className="border p-3">
                                {complaint.location}
                            </td>

                            <td className="border p-3">
                                {complaint.description}
                            </td>

                            <td className="border p-3">
                            {complaint.photo ? (
                                <img
                                src={`data:image/jpeg;base64,${complaint.photo}`}
                                alt="Complaint"
                                className="w-full max-w-md rounded-lg"
                                />
                            ) : (
                                <p>No photo provided.</p>
                            )}
                            </td>

                            <td className="border p-3">
                                {complaint.createdAt
                                    ? new Date(complaint.createdAt).toLocaleDateString()
                                    : "Not available"}
                            </td>

                            <td className="border p-3">
                                {complaint.status || "Open"}
                            </td>

                            <td className="border p-3">
                                <Button
                                    variant="destructive"
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        deleteComplaint(complaint.id);
                                    }}
                                >
                                    Delete
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>

            </table>

            {complaints.length === 0 && (
                <p className="mt-4">
                    No complaints have been submitted.
                </p>
            )}

            {/* Edit popup */}
            {selectedComplaint && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

                    <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-xl">

                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-xl font-bold">
                                Edit Complaint
                            </h2>

                            <button
                                onClick={() => setSelectedComplaint(null)}
                                className="text-gray-500 hover:text-black"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="space-y-4">

                            <div>
                                <label className="mb-1 block font-medium">
                                    Complaint
                                </label>

                                <p className="rounded border bg-gray-50 p-3">
                                    {selectedComplaint.title}
                                </p>
                            </div>

                            <div>
                                <label className="mb-1 block font-medium">
                                    Status
                                </label>

                                <select
                                    value={editStatus}
                                    onChange={(event) => setEditStatus(event.target.value)}
                                    className="w-full rounded border p-2"
                                >
                                    <option value="open">Open</option>
                                    <option value="in progress">In Progress</option>
                                    <option value="resolved">Resolved</option>
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block font-medium">
                                    Admin Comment
                                </label>

                                <textarea
                                    value={adminComment}
                                    onChange={(event) => setAdminComment(event.target.value)}
                                    placeholder="Add a comment or update..."
                                    rows={4}
                                    className="w-full rounded border p-2"
                                />
                            </div>

                        </div>

                        <div className="mt-6 flex justify-end gap-3">

                            <Button
                                variant="outline"
                                onClick={() => setSelectedComplaint(null)}
                            >
                                Cancel
                            </Button>

                            <Button
                                onClick={saveComplaintChanges}
                                disabled={saving}
                            >
                                {saving ? "Saving..." : "Save Changes"}
                            </Button>

                        </div>

                    </div>
                </div>
            )}

        </main>
    );
}
