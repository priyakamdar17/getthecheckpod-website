import { NextResponse } from "next/server";
import { appendToSheet } from "@/lib/sheets";

export async function POST(request: Request) {
  try {
    const { city, whoToMeet, age, linkedin, email } = await request.json();

    if (!city || !whoToMeet || !age || !linkedin || !email) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const timestamp = new Date().toISOString();
    await appendToSheet([[timestamp, city, whoToMeet, String(age), linkedin, email]]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Sheet submission error:", error);
    return NextResponse.json(
      { error: "Failed to submit. Please try again." },
      { status: 500 }
    );
  }
}
