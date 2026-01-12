"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const RedirectSchema = z.object({
  source: z
    .string()
    .min(1, "Link nguồn không được trống")
    .startsWith("/", "Link phải bắt đầu bằng /"),
  destination: z
    .string()
    .min(1, "Link đích không được trống")
    .startsWith("/", "Link phải bắt đầu bằng /"),
  type: z.coerce.number(), // Chuyển string sang number
  isActive: z.coerce.boolean(),
});

export async function getRedirects() {
  return await prisma.redirect.findMany({ orderBy: { createdAt: "desc" } });
}

export async function createRedirect(formData: FormData) {
  const data = {
    source: formData.get("source"),
    destination: formData.get("destination"),
    type: formData.get("type"),
    isActive: true,
  };

  const result = RedirectSchema.safeParse(data);
  if (!result.success)
    return {
      success: false,
      message: "Dữ liệu không hợp lệ (Link phải bắt đầu bằng /)",
    };

  try {
    await prisma.redirect.create({ data: result.data });
    revalidatePath("/dashboard/seo/redirects");
    return { success: true, message: "Tạo chuyển hướng thành công" };
  } catch (error) {
    return { success: false, message: "Link nguồn đã tồn tại!" };
  }
}

export async function deleteRedirect(id: string) {
  try {
    await prisma.redirect.delete({ where: { id } });
    revalidatePath("/dashboard/seo/redirects");
    return { success: true };
  } catch (error) {
    return { success: false, message: "Lỗi khi xóa" };
  }
}
