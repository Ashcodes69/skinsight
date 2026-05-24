import { NextRequest, NextResponse } from "next/server";

const HF_SKINSIGHT_API_URL = "https://ashcodes0007-skinsight.hf.space/predict";
export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get("file") as File | null;

        if (!file) {
            return NextResponse.json(
                { error: "No image uploaded" }, 
                { status: 400 }
            );
        }

        if (!file.type.startsWith("image/")) {
            return NextResponse.json(
                { error: "File must be an image" }, 
                { status: 400 }
            );
        }

        const hfForm = new FormData();
        hfForm.append("file", file);

        const response = await fetch(HF_SKINSIGHT_API_URL, {
            method: "POST",
            body: hfForm
        });

        if (!response.ok) {
            return NextResponse.json(
                { error: "Prediction service error" },
                { status: response.status }
            );
        }

        const data = await response.json();
        return NextResponse.json(data); 

    } catch (err) {
        console.error("Prediction error:", err);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
