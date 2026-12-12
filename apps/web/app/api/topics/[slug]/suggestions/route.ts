import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { createSuggestionSchema } from "@/lib/validators";

export async function POST(
  req: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json(
        { data: null, error: "Unauthorized. Please log in to suggest edits." },
        { status: 401 }
      );
    }

    const topic = await prisma.topic.findUnique({
      where: { slug: params.slug },
      include: { graph: true },
    });

    if (!topic || !topic.graph) {
      return NextResponse.json(
        { data: null, error: "Topic concept graph not found" },
        { status: 404 }
      );
    }

    const body = await req.json();
    const result = createSuggestionSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { data: null, error: result.error.errors[0]?.message || "Invalid input" },
        { status: 400 }
      );
    }

    const { nodeId, type, body: suggestionBody } = result.data;

    const suggestion = await prisma.suggestion.create({
      data: {
        graphId: topic.graph.id,
        userId: (session.user as any).id,
        nodeId,
        type,
        body: suggestionBody.trim(),
        status: "PENDING",
      },
    });

    return NextResponse.json(
      { data: suggestion, error: null },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("POST /api/topics/[slug]/suggestions error:", error);
    return NextResponse.json(
      { data: null, error: "Failed to save suggestion" },
      { status: 500 }
    );
  }
}
