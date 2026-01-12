"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import slugify from "slugify";

// Lấy danh sách danh mục (kèm số lượng sản phẩm)
export async function getProductCategories() {
  return await prisma.productCategory.findMany({
    orderBy: { title: "asc" },
    include: {
      _count: { select: { products: true } },
    },
  });
}

// Thêm hoặc Sửa
export async function upsertProductCategory(formData: FormData) {
  const id = formData.get("id") as string;
  const title = formData.get("title") as string;
  const image = formData.get("image") as string;
  const description = formData.get("description") as string;

  let slug = formData.get("slug") as string;
  if (!slug) {
    slug = slugify(title, { lower: true, locale: "vi" });
  } else {
    slug = slugify(slug, { lower: true, locale: "vi" });
  }

  try {
    // Check trùng slug
    const existing = await prisma.productCategory.findUnique({
      where: { slug },
    });
    if (existing && existing.id !== id) {
      return { success: false, message: "Slug danh mục này đã tồn tại!" };
    }

    const data = { title, slug, image, description };

    if (id) {
      await prisma.productCategory.update({ where: { id }, data });
    } else {
      await prisma.productCategory.create({ data });
    }

    revalidatePath("/dashboard/products/categories");
    return { success: true };
  } catch (error) {
    return { success: false, message: "Lỗi lưu danh mục" };
  }
}

// Xóa danh mục
export async function deleteProductCategory(id: string) {
  try {
    const count = await prisma.product.count({ where: { categoryId: id } });
    if (count > 0) {
      return {
        success: false,
        message: `Không thể xóa: Có ${count} sản phẩm trong danh mục này.`,
      };
    }

    await prisma.productCategory.delete({ where: { id } });
    revalidatePath("/dashboard/products/categories");
    return { success: true };
  } catch (error) {
    return { success: false, message: "Lỗi xóa danh mục" };
  }
}
