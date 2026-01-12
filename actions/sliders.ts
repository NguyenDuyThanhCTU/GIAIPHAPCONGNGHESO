"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// --- SLIDER (NHÓM) ---
export async function getSliders() {
  return await prisma.slider.findMany({ orderBy: { title: "asc" } });
}

export async function createSlider(formData: FormData) {
  const title = formData.get("title") as string;
  const code = formData.get("code") as string;

  try {
    await prisma.slider.create({ data: { title, code } });
    revalidatePath("/dashboard/appearance/sliders");
    return { success: true };
  } catch (e) {
    return { success: false, message: "Mã slider (Code) đã tồn tại!" };
  }
}

export async function deleteSlider(id: string) {
  try {
    await prisma.slider.delete({ where: { id } });
    revalidatePath("/dashboard/appearance/sliders");
    return { success: true };
  } catch (e) {
    return { success: false, message: "Lỗi khi xóa slider" };
  }
}

// --- SLIDER ITEMS (ẢNH) ---
export async function getSliderItems(sliderId: string) {
  return await prisma.sliderItem.findMany({
    where: { sliderId },
    orderBy: { order: "asc" },
  });
}

export async function saveSliderItem(formData: FormData) {
  const id = formData.get("id") as string;
  const sliderId = formData.get("sliderId") as string;

  const data = {
    sliderId,
    title: formData.get("title") as string,
    image: formData.get("image") as string,
    mobileImage: formData.get("mobileImage") as string,
    link: formData.get("link") as string,
    description: formData.get("description") as string,
    order: Number(formData.get("order") || 0),
  };

  try {
    if (id) {
      await prisma.sliderItem.update({ where: { id }, data });
    } else {
      await prisma.sliderItem.create({ data });
    }
    revalidatePath("/dashboard/appearance/sliders");
    return { success: true };
  } catch (e) {
    return { success: false, message: "Lỗi lưu banner" };
  }
}

export async function deleteSliderItem(id: string) {
  await prisma.sliderItem.delete({ where: { id } });
  revalidatePath("/dashboard/appearance/sliders");
  return { success: true };
}
