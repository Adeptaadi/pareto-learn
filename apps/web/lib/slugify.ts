import { prisma } from "./prisma";

export async function generateUniqueSlug(title: string): Promise<string> {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  const safeBase = base || "topic";
  let slug = safeBase;
  let counter = 2;

  while (await prisma.topic.findUnique({ where: { slug } })) {
    slug = `${safeBase}-${counter}`;
    counter++;
  }

  return slug;
}
