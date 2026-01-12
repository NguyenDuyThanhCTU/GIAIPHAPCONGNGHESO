import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { sendError, sendSuccess } from "@/lib/api-response";
import { getSession } from "@/lib/session";
import slugify from "slugify";

// GET: Lấy danh sách danh mục (Có thể lọc theo parentId để làm menu đa cấp)
export async function GET(req: NextRequest) {
  try {
    const categories = await prisma.category.findMany({
      include: {
        _count: { select: { posts: true } }, // Đếm số bài viết trong danh mục
        children: true, // Lấy danh mục con cấp 1
      },
      orderBy: { createdAt: "desc" },
    });
    return sendSuccess(categories);
  } catch (error) {
    return sendError("Failed to fetch categories", 500, error);
  }
}

// POST: Tạo danh mục mới
export async function POST(req: NextRequest) {
  try {
    const user = await getSession();
    if (!user) return sendError("Unauthorized", 401);

    const body = await req.json();
    const { name, description, parentId } = body;

    let slug = slugify(name, { lower: true, strict: true });

    // Check trùng slug
    const exist = await prisma.category.findUnique({ where: { slug } });
    if (exist) slug = `${slug}-${Date.now()}`;

    const category = await prisma.category.create({
      data: {
        name,
        slug,
        description,
        parentId: parentId || null, // Nếu có parentId thì là danh mục con
      },
    });

    return sendSuccess(category, "Category created", 201);
  } catch (error) {
    return sendError("Failed to create category", 500, error);
  }
}
