import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { sendError, sendSuccess } from "@/lib/api-response";
import { getSession } from "@/lib/session";
import slugify from "slugify";

export async function GET() {
  const pages = await prisma.page.findMany();
  return sendSuccess(pages);
}
//Quản lý các trang như: Giới thiệu, Liên hệ, Chính sách.
export async function POST(req: NextRequest) {
  try {
    const user = await getSession();
    if (!user) return sendError("Unauthorized", 401);

    const body = await req.json();
    const { title, content, metaTitle, metaDesc } = body;

    let slug = slugify(title, { lower: true, strict: true });

    const newPage = await prisma.page.create({
      data: {
        title,
        slug,
        content,
        metaTitle,
        metaDesc,
        isActive: true,
      },
    });

    return sendSuccess(newPage, "Page created", 201);
  } catch (error) {
    return sendError("Error creating page", 500, error);
  }
}
