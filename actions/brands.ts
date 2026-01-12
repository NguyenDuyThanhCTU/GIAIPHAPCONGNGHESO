"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import slugify from "slugify";

// Lấy danh sách thương hiệu
export async function getBrands() {
  return await prisma.brand.findMany({
    orderBy: { name: "asc" },
    include: {
      _count: { select: { products: true } }, // Đếm số sản phẩm thuộc brand này
    },
  });
}

// Thêm hoặc Sửa thương hiệu
export async function upsertBrand(formData: FormData) {
  const id = formData.get("id") as string;
  const name = formData.get("name") as string;
  const image = formData.get("image") as string;
  const description = formData.get("description") as string;

  // Xử lý Slug
  let slug = formData.get("slug") as string;
  if (!slug) {
    slug = slugify(name, { lower: true, locale: "vi" });
  } else {
    slug = slugify(slug, { lower: true, locale: "vi" });
  }

  try {
    // Check trùng slug
    const existing = await prisma.brand.findUnique({ where: { slug } });
    if (existing && existing.id !== id) {
      return { success: false, message: "Slug thương hiệu này đã tồn tại!" };
    }

    const data = { name, slug, image, description };

    if (id) {
      await prisma.brand.update({ where: { id }, data });
    } else {
      await prisma.brand.create({ data });
    }

    revalidatePath("/dashboard/products/brands");
    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Lỗi lưu thương hiệu" };
  }
}

// Xóa thương hiệu
export async function deleteBrand(id: string) {
  try {
    // Kiểm tra ràng buộc sản phẩm
    const count = await prisma.product.count({ where: { brandId: id } });
    if (count > 0) {
      return {
        success: false,
        message: `Không thể xóa: Có ${count} sản phẩm thuộc thương hiệu này.`,
      };
    }

    await prisma.brand.delete({ where: { id } });
    revalidatePath("/dashboard/products/brands");
    return { success: true };
  } catch (error) {
    return { success: false, message: "Lỗi xóa thương hiệu" };
  }
}
