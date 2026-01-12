"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getTestimonials() {
  return await prisma.testimonial.findMany({
    orderBy: { order: "asc" }, // Ưu tiên sắp xếp theo thứ tự
  });
}

export async function saveTestimonial(formData: FormData) {
  const id = formData.get("id") as string;
  const data = {
    name: formData.get("name") as string,
    role: formData.get("role") as string,
    content: formData.get("content") as string,
    avatar: formData.get("avatar") as string,
    rating: Number(formData.get("rating") || 5),
    isActive: formData.get("isActive") === "true",
    order: Number(formData.get("order") || 0),
  };

  try {
    if (id) {
      await prisma.testimonial.update({ where: { id }, data });
    } else {
      await prisma.testimonial.create({ data });
    }
    revalidatePath("/dashboard/testimonials");
    return { success: true };
  } catch (e) {
    return { success: false, message: "Lỗi khi lưu nhận xét" };
  }
}

export async function deleteTestimonial(id: string) {
  try {
    await prisma.testimonial.delete({ where: { id } });
    revalidatePath("/dashboard/testimonials");
    return { success: true };
  } catch (e) {
    return { success: false, message: "Lỗi khi xóa" };
  }
}
