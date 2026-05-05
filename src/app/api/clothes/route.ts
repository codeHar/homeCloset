// app/api/clothes/route.ts
import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const clothingSchema = z.object({
  name: z.string(),
  category: z.enum([
    "TOP",
    "BOTTOM",
    "DRESS",
    "SHOES",
    "OUTERWEAR",
    "ACCESSORY",
    "BAG",
    "HAT",
    "SCARF",
    "JEWELRY",
    "OTHER",
  ]),
  tags: z.array(z.string()),
  imageUrl: z.string(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log("clothing:", body);
    const validated = clothingSchema.parse(body);

    console.log("validated clothing:", validated);

    const clothing = await prisma.clothing.create({
      data: {
        userId: "cmopftoyd0001uguq97jrzgm9",
        name: validated.name,
        category: validated.category,
        tags: validated.tags,
        imageUrl: validated.imageUrl,
      },
    });

    return NextResponse.json({ success: true, data: clothing });
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors = error.issues.reduce(
        (acc: Record<string, string[]>, issue) => {
          if (!acc[issue.path[0] as string]) {
            acc[issue.path[0] as string] = [];
          }
          acc[issue.path[0] as string].push(issue.message);
          return acc;
        },
        {},
      );

      return NextResponse.json({ error: errors }, { status: 400 });
    }

    return NextResponse.json(
      { error: "Invalid data " + error },
      { status: 400 },
    );
  }
}

export async function GET() {
  // TODO: Fetch all clothes
  const clothes = await prisma.clothing.findMany();
  console.log("Fetched clothes: ", clothes);
  return NextResponse.json(clothes);
}
