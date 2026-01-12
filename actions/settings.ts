"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/session";

export async function updateSettings(formData: FormData) {
  const user = await getSession();
  // Chỉ Admin hoặc Editor mới được sửa (tùy logic của bạn)

  try {
    // Chuyển FormData thành Object
    const rawData = Object.fromEntries(formData.entries());

    // Tạo mảng các Promise để chạy upsert song song
    const updates = Object.keys(rawData).map((key) => {
      // Bỏ qua các key hệ thống của Next.js nếu có
      if (key.startsWith("$ACTION")) return null;

      const value = rawData[key] as string;

      return prisma.systemSetting.upsert({
        where: { key },
        update: { value },
        create: {
          key,
          value,
          group: "general", // Mặc định gom vào nhóm general
          isPublic: true, // Mặc định là public ra API
        },
      });
    });

    // Lọc bỏ null và chạy transaction
    await prisma.$transaction(updates.filter((p): p is any => p !== null));

    revalidatePath("/dashboard/settings/general");
    // Revalidate cả trang chủ website vì logo/tên web thay đổi
    revalidatePath("/", "layout");

    return { success: true, message: "Cập nhật thông tin thành công!" };
  } catch (error) {
    console.error("Settings Update Error:", error);
    return { success: false, message: "Lỗi khi lưu cài đặt." };
  }
}
