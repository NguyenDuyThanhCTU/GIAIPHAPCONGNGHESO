"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// --- MENU (VỊ TRÍ) ---
export async function getMenus() {
  return await prisma.menu.findMany({ orderBy: { title: "asc" } });
}

export async function createMenu(formData: FormData) {
  const title = formData.get("title") as string;
  const slug = formData.get("slug") as string;

  try {
    await prisma.menu.create({ data: { title, slug } });
    revalidatePath("/dashboard/appearance/menus");
    return { success: true };
  } catch (e) {
    return { success: false, message: "Slug (Mã menu) đã tồn tại!" };
  }
}

export async function deleteMenu(id: string) {
  try {
    await prisma.menu.delete({ where: { id } });
    revalidatePath("/dashboard/appearance/menus");
    return { success: true };
  } catch (e) {
    return { success: false, message: "Lỗi khi xóa menu" };
  }
}

// --- MENU ITEMS (LIÊN KẾT) ---
export async function getMenuItems(menuId: string) {
  const items = await prisma.menuItem.findMany({
    where: { menuId },
    orderBy: { order: "asc" },
  });
  return items; // Trả về dạng phẳng (flat list), Client sẽ xử lý hiển thị cây
}

export async function saveMenuItem(formData: FormData) {
  const id = formData.get("id") as string; // Nếu có ID là sửa, không có là thêm
  const menuId = formData.get("menuId") as string;
  const title = formData.get("title") as string;
  const url = formData.get("url") as string;
  const parentId = (formData.get("parentId") as string) || null;
  const target = formData.get("target") as string;
  const order = Number(formData.get("order") || 0);

  const data = { title, url, parentId, target, order, menuId };

  try {
    if (id) {
      // Update
      // Chặn việc chọn chính mình làm cha của mình
      if (id === parentId)
        return { success: false, message: "Không thể chọn chính mình làm cha" };
      await prisma.menuItem.update({ where: { id }, data });
    } else {
      // Create
      await prisma.menuItem.create({ data });
    }
    revalidatePath("/dashboard/appearance/menus");
    return { success: true };
  } catch (e) {
    console.error(e);
    return { success: false, message: "Lỗi lưu menu item" };
  }
}

export async function deleteMenuItem(id: string) {
  await prisma.menuItem.delete({ where: { id } });
  revalidatePath("/dashboard/appearance/menus");
  return { success: true };
}
