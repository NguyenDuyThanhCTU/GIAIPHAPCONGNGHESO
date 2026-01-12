"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import slugify from "slugify";

export async function getTags() {
  return await prisma.tag.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { posts: true } } }, // Đếm số bài viết dùng tag này
  });
}

export async function upsertTag(formData: FormData) {
  const id = formData.get("id") as string;
  const name = formData.get("name") as string;
  const slug = slugify(name, { lower: true, locale: "vi" });

  try {
    // Check trùng slug
    const existing = await prisma.tag.findUnique({ where: { slug } });
    if (existing && existing.id !== id) {
      return { success: false, message: "Tag này đã tồn tại!" };
    }

    if (id) {
      await prisma.tag.update({ where: { id }, data: { name, slug } });
    } else {
      await prisma.tag.create({ data: { name, slug } });
    }
    revalidatePath("/dashboard/posts/tags");
    return { success: true };
  } catch (error) {
    return { success: false, message: "Lỗi lưu Tag" };
  }
}

export async function deleteTag(id: string) {
  try {
    await prisma.tag.delete({ where: { id } });
    revalidatePath("/dashboard/posts/tags");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      message: "Không thể xóa Tag này (có thể đang được sử dụng)",
    };
  }
}
