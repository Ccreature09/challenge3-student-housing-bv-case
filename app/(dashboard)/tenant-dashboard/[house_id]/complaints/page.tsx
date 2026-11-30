"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link";
import { useEffect, useState } from 'react'; // useEffect allows for running of side effects, such as fetching. It synchronises components with external systems (APIs, event listeners etc.)

type Complaint = {
  title: string;
  location: string;
  description: string;
  photo: string | null;
}

export default function ViewComplaints() {
  const [ complaints, setComplaints ] = useState<Complaint[]>([]); //this is a react hook. It declares an array of Complaint object & provides a setter function to update it.
  const [ loading, setLoading ] = useState(true);
  
  useEffect(() => {

    async function getComplaints() {
      try {
        const response = await fetch("/api/complaints");

        if(!response.ok) {
          throw new Error("could not fetch complaints");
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
                Complaints Overview
            </h1>

            <table className="w-full border-collapse border">

                <thead>
                    <tr className="bg-gray-200">
                        <th className="border p-3">Title</th>
                        <th className="border p-3">Location</th>
                        <th className="border p-3">Description</th>
                        <th className="border p-3">Photo</th>
                    </tr>
                </thead>

                <tbody>
                    {complaints.map((complaint, index) => ( //makes a new row for each complaint
                        <tr key={index}>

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

                        </tr>
                    ))}
                </tbody>

            </table>

            {complaints.length === 0 && (
                <p className="mt-4">No complaints have been submitted.</p>
            )}

        </main>
  );
}
