// app/api/clothes/route.ts
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const clothingSchema = z.object({
  name: z.string(),
  category: z.string(),
  tags: z.array(z.string()),
  imageUrl: z.string().url(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = clothingSchema.parse(body);

    // TODO: Save to your database
    // Example with Prisma:
    // const clothing = await prisma.clothing.create({
    //   data: validated
    // });

    return NextResponse.json({ success: true, data: validated });
  } catch (error) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}

export async function GET() {
  // TODO: Fetch all clothes
  return NextResponse.json({ clothes: [] });
}
