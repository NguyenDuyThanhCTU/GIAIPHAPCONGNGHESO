"use server";

import prisma from "@/lib/prisma";

// 1. Lấy cấu hình hệ thống (Trả về dạng Object { key: value } để dễ dùng)
export async function getSystemSettings() {
  try {
    const settings = await prisma.systemSetting.findMany({
      where: { isPublic: true },
    });

    // Chuyển mảng thành Object: { "site_name": "ABC Store", "site_logo": "..." }
    const settingsMap: Record<string, string> = {};
    settings.forEach((s: any) => {
      if (s.value) settingsMap[s.key] = s.value;
    });

    return settingsMap;
  } catch (error) {
    return {};
  }
}

// 2. Lấy Menu theo Slug (Bao gồm phân cấp cha-con)
export async function getMenuBySlug(slug: string) {
  try {
    const menu = await prisma.menu.findUnique({
      where: { slug },
      include: {
        items: {
          where: { parentId: null }, // Chỉ lấy cấp cha
          orderBy: { order: "asc" },
          include: {
            children: {
              // Lấy cấp con (Sub-menu)
              orderBy: { order: "asc" },
            },
          },
        },
      },
    });
    return menu ? menu.items : [];
  } catch (error) {
    return [];
  }
}
