"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import slugify from "slugify";

// Lấy danh sách thuộc tính (kèm values)
export async function getAttributes() {
  return await prisma.attribute.findMany({
    orderBy: { name: "asc" },
    include: {
      values: {
        orderBy: { value: "asc" },
      },
    },
  });
}

// 1. XỬ LÝ NHÓM THUỘC TÍNH (CHA)
export async function upsertAttribute(formData: FormData) {
  const id = formData.get("id") as string;
  const name = formData.get("name") as string;
  // Tự tạo code từ name nếu không nhập (VD: Màu sắc -> mau-sac)
  let code = formData.get("code") as string;
  if (!code) code = slugify(name, { lower: true, locale: "vi" });

  try {
    if (id) {
      await prisma.attribute.update({ where: { id }, data: { name, code } });
    } else {
      // Check trùng code
      const exist = await prisma.attribute.findUnique({ where: { code } });
      if (exist)
        return { success: false, message: "Mã thuộc tính đã tồn tại!" };

      await prisma.attribute.create({ data: { name, code } });
    }
    revalidatePath("/dashboard/products/attributes");
    return { success: true };
  } catch (error) {
    return { success: false, message: "Lỗi lưu thuộc tính" };
  }
}

export async function deleteAttribute(id: string) {
  try {
    await prisma.attribute.delete({ where: { id } });
    revalidatePath("/dashboard/products/attributes");
    return { success: true };
  } catch (error) {
    return { success: false, message: "Lỗi xóa thuộc tính" };
  }
}

// 2. XỬ LÝ GIÁ TRỊ THUỘC TÍNH (CON)
export async function upsertAttributeValue(formData: FormData) {
  const id = formData.get("id") as string;
  const attributeId = formData.get("attributeId") as string;
  const value = formData.get("value") as string;
  const valueCode = formData.get("valueCode") as string; // Mã màu Hex (nếu có)

  try {
    if (id) {
      await prisma.attributeValue.update({
        where: { id },
        data: { value, valueCode },
      });
    } else {
      await prisma.attributeValue.create({
        data: { attributeId, value, valueCode },
      });
    }
    revalidatePath("/dashboard/products/attributes");
    return { success: true };
  } catch (error) {
    return { success: false, message: "Lỗi lưu giá trị" };
  }
}

export async function deleteAttributeValue(id: string) {
  try {
    await prisma.attributeValue.delete({ where: { id } });
    revalidatePath("/dashboard/products/attributes");
    return { success: true };
  } catch (error) {
    return { success: false, message: "Lỗi xóa giá trị" };
  }
}
