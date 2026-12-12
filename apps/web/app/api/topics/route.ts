import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { createTopicSchema } from "@/lib/validators";
import { generateUniqueSlug } from "@/lib/slugify";
import { generateConceptGraph } from "@/lib/ai";

// GET /api/topics - Paginated topic listing
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get("limit") || "12", 10)));
    const search = searchParams.get("search")?.trim() || "";
    const category = searchParams.get("category")?.trim() || "";

    const where: any = {};
    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }
    if (category && category !== "ALL") {
      where.category = category;
    }

    const [total, topics] = await Promise.all([
      prisma.topic.count({ where }),
      prisma.topic.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: "desc" },
        include: {
          graph: {
            select: {
              isAIDraft: true,
              generatedAt: true,
            },
          },
        },
      }),
    ]);

    return NextResponse.json({
      data: {
        topics,
        total,
        page,
        totalPages: Math.ceil(total / limit),
      },
      error: null,
    });
  } catch (error: any) {
    console.error("GET /api/topics error:", error);
    return NextResponse.json(
      { data: null, error: "Failed to fetch topics" },
      { status: 500 }
    );
  }
}

// POST /api/topics - Create topic & generate AI graph
export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json(
        { data: null, error: "Unauthorized. Please log in to create topics." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const result = createTopicSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { data: null, error: result.error.errors[0]?.message || "Invalid input" },
        { status: 400 }
      );
    }

    const { title, description, category } = result.data;
    const slug = await generateUniqueSlug(title);

    // Generate Pareto concept tree
    const rootNode = await generateConceptGraph(title, description);

    const topic = await prisma.topic.create({
      data: {
        slug,
        title: title.trim(),
        description: description.trim(),
        category,
        authorId: (session.user as any).id,
        graph: {
          create: {
            rootNode: rootNode as any,
            isAIDraft: true,
          },
        },
      },
      include: {
        graph: true,
      },
    });

    return NextResponse.json({ data: topic, error: null }, { status: 201 });
  } catch (error: any) {
    console.error("POST /api/topics error:", error);
    return NextResponse.json(
      { data: null, error: "Failed to create topic" },
      { status: 500 }
    );
  }
}
