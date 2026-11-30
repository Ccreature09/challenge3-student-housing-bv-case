"use client" //allows for use of event handlers

import { Button } from "@/components/ui/button"
import { useState } from "react";



export default function CreateComplaints() {
    const [title, setTitle] = useState("");
    const [location, setLocation] = useState("");
    const [description, setDescription] = useState("");
    const [photo, setPhoto] = useState<File | null>(null);

    async function formSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault(); //stops page from refreshing upon form submit
    
        const form = event.currentTarget;
        const formData = new FormData(event.currentTarget);
        
        try {
            const response = await fetch("/api/complaints", { //fetch sends request to backend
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
            throw new Error(data.message || 'Failed to Submit!');
        }

        
        alert(data.message);

        //the following resets the form upon successful submit
                form.reset();
                setTitle("");
                setLocation("");
                setDescription("");
                setPhoto(null);

            } catch (error) {
                console.error(error);
                alert("Could not submit your complaint.");
            }
        }

    

    
    
    return (
    <div w-full>
        <p className = "text-center text-2xl">Create Complaints</p>

        <div className="w-full max-w-xs">
        
        <form onSubmit={formSubmit} className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4 w-500 h-210">
            
            <div className="mb-4">
            
            <label className="block text-gray-700 text-sm font-bold mb-2">
                    Title

            </label>
                
                <input
                    id="title"
                    name="title"
                    type="text"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                />
            
            </div>
                
                <div className="mb-6">
                <label className="block text-gray-700 text-sm font-bold mb-2">

                    Location

                </label>

                <input
                    id="location"
                    name="location"
                    type="text"
                    value={location}
                    onChange={(event) => setLocation(event.target.value)}
                    required
                />
                

                <div className="mb-6">
                
                <label className="block text-gray-700 text-sm font-bold mb-2">

                    Description

                </label>

                    <textarea //used textarea as there is likely more text
                        id="description"
                        name="description"
                        value={description}
                        onChange={(event) => setDescription(event.target.value)}
                        required
                    />
                </div>
                </div>

                
                <div className="mb-6">
                <label className="block text-gray-700 text-sm font-bold mb-2">

                    Photo (optional)
                    
                </label>
                <img src="/images/photo.webp" alt="Camera image" className="w-20 h-20"></img>
                <input
                    className="shadow appearance-none border rounded w-60 py-2 px-3 text-gray-700 leading-tight h-50 focus:outline-none focus:shadow-outline" 
                    type="file"
                    id="imageUpload"
                    name="photo"
                    accept="image/*"
                    onChange={(event) => setPhoto(event.target.files?.[0] ?? null)}
                    placeholder="Insert a Picture"/>
                    

                </div>

                <div className="flex items-center justify-between">
                    <Button type="submit">Submit Complaint</Button>
                </div>
            </form>
            <p className="text-center text-gray-500 text-xs">
                &copy;2020 Acme Corp. All rights reserved.
            </p>
        </div>
    </div>
    )};