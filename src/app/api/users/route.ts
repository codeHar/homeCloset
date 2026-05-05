import { NextRequest, NextResponse } from "next/server";
import z from "zod";

const userSchema = z.object({
  name: z.string().optional(),
  email: z.email(),
  password: z.string().min(6),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log("Received user data:", body);
    const validatedData = userSchema.parse(body);
    console.log("Validated user data:", validatedData);

    return NextResponse.json({ success: true, data: validatedData });
  } catch (error) {
    console.error("Error processing user data:", error);
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}
