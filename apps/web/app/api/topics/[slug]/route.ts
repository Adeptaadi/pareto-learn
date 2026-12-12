import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const topic = await prisma.topic.findUnique({
      where: { slug: params.slug },
      include: {
        author: {
          select: {
            name: true,
          },
        },
      },
    });

    if (!topic) {
      return NextResponse.json(
        { data: null, error: "Topic not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ data: topic, error: null });
  } catch (error: any) {
    console.error("GET /api/topics/[slug] error:", error);
    return NextResponse.json(
      { data: null, error: "Internal server error" },
      { status: 500 }
    );
  }
}
