import { db } from "@/db";
import { maintenanceOrComplaints } from "@/supabase/migrations/schema";
import { NextResponse } from "next/server";
import { eq, and, isNull } from "drizzle-orm";
import { getAuthenticatedProfile } from "@/lib/server-auth";
import { AuthenticationRequiredError } from "@/lib/action-result";

export async function POST(request: Request) {
    try {
        const formData= await request.formData();
        const title = formData.get("title");
        const location = formData.get("location");
        const description = formData.get("description");
        const photo = formData.get("photo"); //allows photo to be null when the value on the left is undefined/null (optional field). || is a null/undefined operator


        if (
            typeof title !== "string" || //checks whether input is a string
            typeof location !== "string" ||
            typeof description !== "string" || // || is or
            !title.trim() || //checks whether input is empty
            !location.trim() ||
            !description.trim()
        )
            
            {
            return NextResponse.json(
                { message: "Please provide a title, location, and description"},
                { status: 400 }
            );

        }

        let photoBuffer: Buffer | null = null;

        if (photo instanceof File && photo.size > 0 ) {
             //this checks that the uploaded file is an image
            if(!photo.type.startsWith("image/")) {
                return NextResponse.json(
                    { message: "Please upload an image file." },
                    { status: 400 }
                );
            }
        
    
        const arrayBuffer = await photo.arrayBuffer(); //converts image into a buffer
        photoBuffer = Buffer.from(arrayBuffer);
        
        }
            await db.insert(maintenanceOrComplaints).values({ //this has to be placed after the validation, as if the validation fails, the function runs an error before reaching an insert. But if it succeeds, the if block gets skipped entirely
                title: title.trim(),
                location: location.trim(),
                description: description.trim(),
                photo: photoBuffer
            });

            return NextResponse.json(
                { message: "Complaint saved successfully!" },
                { status: 201 }
            );
        

        } catch (error) {
            console.error(error);

            return NextResponse.json(
                { message: "Something went wrong. Please try again later!"},
                { status: 500 }
            );
    }
}

export async function GET(request: Request) {
    try {
        const profile = await getAuthenticatedProfile();
        console.log("AUTHENTICATED USER ID:", profile.id);
        const complaints = await db
            .select({
                id: maintenanceOrComplaints.id,
                title: maintenanceOrComplaints.title,
                location: maintenanceOrComplaints.location,
                description: maintenanceOrComplaints.description,
                photo: maintenanceOrComplaints.photo,
                createdAt: maintenanceOrComplaints.createdAt,
                status: maintenanceOrComplaints.status,
                response: maintenanceOrComplaints.response,
            })
            .from(maintenanceOrComplaints)
            .where(isNull(maintenanceOrComplaints.type));

        return NextResponse.json(
            { complaints },
            { status: 200 }
        );

    } catch (error) {
        if (error instanceof AuthenticationRequiredError) {
            return NextResponse.redirect(new URL("/login", request.url));
        }
        console.error(error);

        return NextResponse.json(
            { message: "Could not retrieve complaints" },
            { status: 500 }
        );
    }
}

export async function PATCH(request: Request) {
    try {
        const body = await request.json(); // retrieves info sent from frontend (request body), and parses it into a JS object.

        const { id, status, response } = body;

        // Validate the information
        if (
            typeof id !== "string" ||
            !id.trim() ||
            !["open", "in progress", "resolved"].includes(status) ||
            typeof response !== "string"
        ) {
            return NextResponse.json(
                { message: "Invalid complaint information." },
                { status: 400 }
            );
        }

        // Update the complaint
        const updatedComplaint = await db
            .update(maintenanceOrComplaints)
            .set({
                status: status,
                response: response.trim(),
                updatedAt: new Date().toISOString(),
            })
            .where(
                and(
                    eq(maintenanceOrComplaints.id, id),
                    isNull(maintenanceOrComplaints.type) // Ensures that only complaints (not maintenance requests) are updated   
                )
            )
            .returning({
                id: maintenanceOrComplaints.id,
                title: maintenanceOrComplaints.title,
                location: maintenanceOrComplaints.location,
                description: maintenanceOrComplaints.description,
                photo: maintenanceOrComplaints.photo,
                createdAt: maintenanceOrComplaints.createdAt,
                status: maintenanceOrComplaints.status,
                response: maintenanceOrComplaints.response,
            });

        if (updatedComplaint.length === 0) {
            return NextResponse.json(
                { message: "Complaint not found." },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                message: "Complaint updated successfully!",
                complaint: updatedComplaint[0],
            },
            { status: 200 }
        );

    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { message: "Could not update complaint." },
            { status: 500 }
        );
    }
}
    
export async function DELETE(request: Request) {
    try {
        const body = await request.json();
        const { id } = body;

        if (typeof id !== "string" || !id.trim()) {
            return NextResponse.json(
                { message: "A valid complaint ID is required." },
                { status: 400 }
            );
        }

        const deletedComplaint = await db 
            .delete(maintenanceOrComplaints)
            .from(maintenanceOrComplaints)
            .where(isNull(maintenanceOrComplaints.type))
            .returning({
                id: maintenanceOrComplaints.id,
            });

        if (deletedComplaint.length === 0) {
            return NextResponse.json(
                { message: "Complaint not found." },
                { status: 404 }
            );
        }

        return NextResponse.json(
            { message: "Complaint deleted successfully!" },
            { status: 200 }
        );

    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { message: "Could not delete complaint." },
            { status: 500 }
        );
    }
}