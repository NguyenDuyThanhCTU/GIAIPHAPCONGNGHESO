"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import slugify from "slugify";

// Lấy danh sách bài viết (Hỗ trợ Search & Pagination)
export async function getPosts({
  query = "",
  page = 1,
  limit = 10,
}: {
  query?: string;
  page?: number;
  limit?: number;
}) {
  const skip = (page - 1) * limit;

  // Điều kiện lọc
  const where: any = {};
  if (query) {
    where.OR = [
      { title: { contains: query } }, // Bỏ mode 'insensitive' nếu DB là MySQL, giữ nếu là Postgres
    ];
  }

  try {
    // Lấy data và tổng số record song song
    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where,
        include: {
          category: true, // Lấy kèm tên chuyên mục
          author: { select: { name: true, avatar: true } }, // Lấy tên tác giả
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.post.count({ where }),
    ]);

    return { posts, total, totalPages: Math.ceil(total / limit) };
  } catch (error) {
    console.error("Error fetching posts:", error);
    return { posts: [], total: 0, totalPages: 0 };
  }
}

// Xóa bài viết
export async function deletePost(id: string) {
  try {
    await prisma.post.delete({ where: { id } });
    revalidatePath("/dashboard/posts");
    return { success: true };
  } catch (error) {
    return { success: false, message: "Lỗi khi xóa bài viết" };
  }
}

// Lấy danh sách chuyên mục cho Dropdown
export async function getCategoriesSelect() {
  return await prisma.postCategory.findMany({
    select: { id: true, title: true },
    orderBy: { title: "asc" },
  });
}

// Lấy chi tiết bài viết (Dùng cho trang Edit)
export async function getPostById(id: string) {
  return await prisma.post.findUnique({
    where: { id },
    include: {
      tags: true, // Lấy kèm tags
    },
  });
}

export async function upsertPost(formData: FormData, postId?: string) {
  const title = formData.get("title") as string;
  const slugRaw = formData.get("slug") as string;
  const slug = slugRaw
    ? slugify(slugRaw, { lower: true, locale: "vi" })
    : slugify(title, { lower: true, locale: "vi" });

  const thumbnail = formData.get("thumbnail") as string;
  const excerpt = formData.get("excerpt") as string;
  const content = formData.get("content") as string;
  const categoryId = formData.get("categoryId") as string;
  const status = formData.get("status") as any;

  // 1. XỬ LÝ TAGS (Logic của bạn đã đúng)
  const tagIdsJson = formData.get("tagIds") as string;
  const tagIds = tagIdsJson ? JSON.parse(tagIdsJson) : [];
  const tagsConnect = tagIds.map((id: string) => ({ id }));

  try {
    // 2. Kiểm tra trùng Slug
    const existing = await prisma.post.findUnique({ where: { slug } });
    if (existing && existing.id !== postId) {
      return { success: false, message: "Đường dẫn (Slug) này đã tồn tại!" };
    }

    // 3. Chuẩn bị dữ liệu chung (ĐÃ XÓA PHẦN AUTHOR Ở ĐÂY ĐỂ TRÁNH LỖI)
    const data = {
      title,
      slug,
      thumbnail,
      excerpt,
      content,
      status,
      categoryId: categoryId || null,
    };

    if (postId) {
      // --- TRƯỜNG HỢP UPDATE ---
      await prisma.post.update({
        where: { id: postId },
        data: {
          ...data,
          tags: {
            set: [], // Xóa kết nối cũ
            connect: tagsConnect, // Nối cái mới
          },
          // Không update author để giữ nguyên tác giả ban đầu
        },
      });
    } else {
      // --- TRƯỜNG HỢP CREATE ---

      // Lấy User đầu tiên trong DB để làm tác giả (Fix tạm thời)
      const firstUser = await prisma.user.findFirst();
      if (!firstUser) {
        return {
          success: false,
          message: "Lỗi: Hệ thống chưa có User nào để gán tác giả!",
        };
      }

      await prisma.post.create({
        data: {
          ...data,
          authorId: firstUser.id, // Chỉ gán authorId ở đây
          tags: {
            connect: tagsConnect,
          },
        },
      });
    }

    revalidatePath("/dashboard/posts");
    return { success: true };
  } catch (error) {
    console.error("Lỗi chi tiết:", error); // In lỗi ra terminal để dễ debug
    return {
      success: false,
      message: "Lỗi lưu bài viết (Xem terminal server)",
    };
  }
}
