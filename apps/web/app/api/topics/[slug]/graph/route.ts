import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateConceptGraph } from "@/lib/ai";

export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const topic = await prisma.topic.findUnique({
      where: { slug: params.slug },
      include: {
        graph: true,
      },
    });

    if (!topic) {
      return NextResponse.json(
        { data: null, error: "Topic not found" },
        { status: 404 }
      );
    }

    // If graph exists, return cached graph immediately
    if (topic.graph) {
      return NextResponse.json({
        data: {
          id: topic.graph.id,
          topicId: topic.id,
          rootNode: topic.graph.rootNode,
          isAIDraft: topic.graph.isAIDraft,
          generatedAt: topic.graph.generatedAt,
        },
        error: null,
      });
    }

    // Lazy generation: generate if topic exists without graph
    const rootNode = await generateConceptGraph(topic.title, topic.description);
    const newGraph = await prisma.conceptGraph.create({
      data: {
        topicId: topic.id,
        rootNode: rootNode as any,
        isAIDraft: true,
      },
    });

    return NextResponse.json({
      data: {
        id: newGraph.id,
        topicId: topic.id,
        rootNode: newGraph.rootNode,
        isAIDraft: newGraph.isAIDraft,
        generatedAt: newGraph.generatedAt,
      },
      error: null,
    });
  } catch (error: any) {
    console.error("GET /api/topics/[slug]/graph error:", error);
    return NextResponse.json(
      { data: null, error: "Failed to load concept graph" },
      { status: 500 }
    );
  }
}
