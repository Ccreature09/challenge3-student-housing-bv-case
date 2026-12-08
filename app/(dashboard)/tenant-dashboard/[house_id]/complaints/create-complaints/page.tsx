
"use client";

import { Button } from "@/components/ui/button";
import { Link } from "lucide-react";
import { useState } from "react";

export default function CreateComplaints() {
    const [title, setTitle] = useState("");
    const [location, setLocation] = useState("");
    const [description, setDescription] = useState("");

    async function formSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const form = event.currentTarget;
        const formData = new FormData(form);

        try {
            const response = await fetch("/api/complaints", {
                method: "POST",
                body: formData,
            });

            const responseText = await response.text();

            console.log("Response status:", response.status);
            console.log("Response content:", responseText);

            let data;

            try {
                data = JSON.parse(responseText);
            } catch {
                throw new Error("The server did not return valid JSON.");
            }

            if (!response.ok) {
                throw new Error(data.message || "Failed to submit!");
            }

            alert(data.message);

            // Reset the form after successful submission
            form.reset();
            setTitle("");
            setLocation("");
            setDescription("");

        } catch (error) {
            console.error(error);
            alert("Could not submit your complaint.");
        }
    }

    return (
        <main className="w-full px-4 py-8">

            <h1 className="text-center text-2xl font-bold mb-8">
                Create Complaint
            </h1>

            <div className="w-full max-w-2xl mx-auto">

                <form
                    onSubmit={formSubmit}
                    className="bg-white shadow-md rounded-lg px-8 py-8 w-full"
                >

                    {/* Title */}
                    <div className="mb-6">

                        <label
                            htmlFor="title"
                            className="block text-gray-700 text-sm font-bold mb-2"
                        >
                            Title
                        </label>

                        <input
                            id="title"
                            name="title"
                            type="text"
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                            placeholder="Enter a complaint title"
                            className="border border-gray-300 rounded-md w-full py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                            maxLength={100}
                        />

                    </div>

                    {/* Location */}
                    <div className="mb-6">

                        <label
                            htmlFor="location"
                            className="block text-gray-700 text-sm font-bold mb-2"
                        >
                            Location
                        </label>

                        <input
                            id="location"
                            name="location"
                            type="text"
                            value={location}
                            onChange={(event) => setLocation(event.target.value)}
                            placeholder="Enter the building and room number"
                            className="border border-gray-300 rounded-md w-full py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                            maxLength={100}
                        />

                    </div>

                    {/* Description */}
                    <div className="mb-6">

                        <label
                            htmlFor="description"
                            className="block text-gray-700 text-sm font-bold mb-2"
                        >
                            Description
                        </label>

                        <textarea
                            id="description"
                            name="description"
                            value={description}
                            onChange={(event) => setDescription(event.target.value)}
                            placeholder="Describe your complaint in detail"
                            className="border border-gray-300 rounded-md w-full py-3 px-4 text-gray-700 min-h-32 resize-y focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                            maxLength={500}
                        />

                    </div>

                    {/* Photo */}
                    <div className="mb-8">

                        <label
                            htmlFor="photo"
                            className="block text-gray-700 text-sm font-bold mb-2"
                        >
                            Photo (optional)
                        </label>

                        <label 
                        htmlFor="photo" 
                        className="flex flex-col items-center justify-center border border-gray-300 rounded-md w-full p-6 text-gray-700 cursor-pointer"
                        >
                        <img
                            src="/images/photo.webp"
                            alt="Camera image"
                            className="w-16 h-16 mb-3"
                        />
                        
                        <span className="text-sm font-medium">Click to upload a photo</span>

                        <input
                            id="photo"
                            name="photo"
                            type="file"
                            accept="image/*"
                            className="hidden"
                        />
                        </label>


                    </div>

                    {/* Submit */}
                    <div className="flex justify-end">

                        <Button type="submit">
                            Submit Complaint
                        </Button>

                    </div>

                </form>

            </div>

        </main>
    );
}
