import { db } from "@/db";
import {
  maintenanceOrComplaints
} from "@/supabase/migrations/schema";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const formData= await request.formData();
        const title = formData.get("title");
        const location = formData.get("location");
        const description = formData.get("description");
        const photo = formData.get("photo");; //allows photo to be null when the value on the left is undefined/null (optional field). || is a null/undefined operator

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

export async function GET() {
    try {
        const complaints = await db

        .select({
            title: maintenanceOrComplaints.title,
            location: maintenanceOrComplaints.location,
            description: maintenanceOrComplaints.description,
            photo: maintenanceOrComplaints.photo,
            createdAt: maintenanceOrComplaints.createdAt,
            status: maintenanceOrComplaints.status,
        })
        .from(maintenanceOrComplaints)

            return NextResponse.json(
                { complaints },
                { status: 200 } //200 is a HTTP status code. It means that the server has successfully processed the request.
            );
    } catch ( error ) {
        console.error(error);

        return NextResponse.json(
            { message: "Could not retrieve complaints" },
            { status: 500 }
        );
    }
    
}