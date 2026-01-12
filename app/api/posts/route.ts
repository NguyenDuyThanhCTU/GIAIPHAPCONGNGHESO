import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { sendError, sendSuccess } from "@/lib/api-response";
import { getSession } from "@/lib/session";
import slugify from "slugify";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = 10;
  const skip = (page - 1) * limit;

  try {
    const posts = await prisma.post.findMany({
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
      include: {
        category: { select: { name: true, slug: true } }, // Chỉ lấy tên và slug danh mục
        author: { select: { name: true } },
        tags: true,
      },
    });

    return sendSuccess(posts);
  } catch (error) {
    return sendError("Error fetching posts", 500, error);
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getSession();
    if (!user) return sendError("Unauthorized", 401);

    const body = await req.json();
    const { title, content, excerpt, thumbnail, categoryId, tags } = body;
    // tags là mảng string: ["news", "hot"]

    let slug = slugify(title, { lower: true, strict: true });

    // Logic xử lý Tags: Nếu tag chưa có thì tạo mới, có rồi thì nối vào
    const tagConnect = tags
      ? tags.map((tagName: string) => ({
          where: { slug: slugify(tagName, { lower: true }) },
          create: { name: tagName, slug: slugify(tagName, { lower: true }) },
        }))
      : [];

    const newPost = await prisma.post.create({
      data: {
        title,
        slug,
        content,
        excerpt,
        thumbnail,
        authorId: user.id,
        categoryId,
        status: "PUBLISHED", // Mặc định publish luôn hoặc lấy từ body
        tags: {
          connectOrCreate: tagConnect, // Rất mạnh: Tự tìm hoặc tạo mới Tag
        },
      },
    });

    return sendSuccess(newPost, "Post created", 201);
  } catch (error) {
    return sendError("Failed to create post", 500, error);
  }
}
