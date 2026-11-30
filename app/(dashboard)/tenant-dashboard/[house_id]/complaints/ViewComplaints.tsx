
"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useEffect, useState } from "react";

type Complaint = {
    id: string;
    title: string;
    location: string;
    description: string;
    photo: string | null;
    createdAt: string | null;
    status: string | null;
};

type ViewComplaintsProps = {
    houseId: string;
};

export default function ViewComplaints({ houseId }: ViewComplaintsProps) {
    const [complaints, setComplaints] = useState<Complaint[]>([]);
    const [loading, setLoading] = useState(true);

    const base = `/tenant-dashboard/${houseId}/complaints`;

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

    return (
        <main className="p-8">

            <h1 className="text-2xl font-bold mb-6">
                View Complaints
            </h1>

            <div className="flex items-center justify-between mb-6">
                <Link href={`${base}/create-complaints`}>
                    <Button>
                        Create New Complaint
                    </Button>
                </Link>
            </div>

            <table className="w-full border-collapse border">

                <thead>
                    <tr className="bg-gray-200">
                        <th className="border p-3">Title</th>
                        <th className="border p-3">Location</th>
                        <th className="border p-3">Description</th>
                        <th className="border p-3">Photo</th>
                        <th className="border p-3">Created At</th>
                        <th className="border p-3">Status</th>
                    </tr>
                </thead>

                <tbody>
                    {complaints.map((complaint) => (
                        <tr key={complaint.id}>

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
                                    <a
                                        href={complaint.photo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-600 underline"
                                    >
                                        View photo
                                    </a>
                                ) : (
                                    "No photo provided"
                                )}
                            </td>

                            <td className="border p-3">
                                {complaint.createdAt
                                    ? new Date(complaint.createdAt).toLocaleDateString()
                                    : "Not available"}
                            </td>

                            <td className="border p-3">
                                {complaint.status || "Pending"}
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

        </main>
    );
}
