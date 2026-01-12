"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import slugify from "slugify";

// Lấy danh sách chuyên mục
export async function getCategories() {
  return await prisma.postCategory.findMany({
    orderBy: { title: "asc" },
    include: {
      _count: {
        select: { posts: true }, // Đếm số bài viết
      },
    },
  });
}

// Thêm hoặc Sửa chuyên mục
export async function upsertCategory(formData: FormData) {
  const id = formData.get("id") as string;
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;

  // Xử lý Slug: Nếu người dùng nhập thì lấy, không thì tự tạo từ Title
  let slug = formData.get("slug") as string;
  if (!slug) {
    slug = slugify(title, { lower: true, locale: "vi" });
  } else {
    slug = slugify(slug, { lower: true, locale: "vi" });
  }

  try {
    // 1. Kiểm tra trùng Slug
    const existing = await prisma.postCategory.findUnique({ where: { slug } });
    if (existing && existing.id !== id) {
      return { success: false, message: "Đường dẫn (Slug) này đã tồn tại!" };
    }

    const data = { title, slug, description };

    if (id) {
      // Update
      await prisma.postCategory.update({ where: { id }, data });
    } else {
      // Create
      await prisma.postCategory.create({ data });
    }

    revalidatePath("/dashboard/posts/categories");
    // Cũng cần revalidate trang viết bài vì dropdown chuyên mục thay đổi
    revalidatePath("/dashboard/posts/create");
    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Lỗi khi lưu chuyên mục" };
  }
}

// Xóa chuyên mục
export async function deleteCategory(id: string) {
  try {
    // Kiểm tra xem có bài viết nào đang dùng chuyên mục này không
    const count = await prisma.post.count({ where: { categoryId: id } });
    if (count > 0) {
      return {
        success: false,
        message: `Không thể xóa: Có ${count} bài viết đang thuộc chuyên mục này.`,
      };
    }

    await prisma.postCategory.delete({ where: { id } });
    revalidatePath("/dashboard/posts/categories");
    revalidatePath("/dashboard/posts/create");
    return { success: true };
  } catch (error) {
    return { success: false, message: "Lỗi khi xóa chuyên mục" };
  }
}
