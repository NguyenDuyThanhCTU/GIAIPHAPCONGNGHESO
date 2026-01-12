"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// Lấy danh sách Coupon
export async function getCoupons() {
  return await prisma.coupon.findMany({
    orderBy: { createdAt: "desc" },
  });
}

// Thêm hoặc Sửa Coupon
export async function upsertCoupon(formData: FormData) {
  const id = formData.get("id") as string;
  const code = (formData.get("code") as string).toUpperCase().trim(); // Luôn viết hoa
  const type = formData.get("type") as "PERCENT" | "FIXED";
  const value = parseFloat(formData.get("value") as string);
  const minOrderValue =
    parseFloat(formData.get("minOrderValue") as string) || 0;

  const startDate = new Date(formData.get("startDate") as string);
  const endDate = new Date(formData.get("endDate") as string);

  const usageLimitRaw = formData.get("usageLimit") as string;
  const usageLimit = usageLimitRaw ? parseInt(usageLimitRaw) : null;

  const isActive = formData.get("isActive") === "true";

  try {
    // Validate cơ bản
    if (endDate < startDate) {
      return {
        success: false,
        message: "Ngày kết thúc phải sau ngày bắt đầu!",
      };
    }

    // Check trùng Code
    const existing = await prisma.coupon.findUnique({ where: { code } });
    if (existing && existing.id !== id) {
      return { success: false, message: "Mã giảm giá này đã tồn tại!" };
    }

    const data = {
      code,
      type,
      value,
      minOrderValue,
      startDate,
      endDate,
      usageLimit,
      isActive,
    };

    if (id) {
      await prisma.coupon.update({ where: { id }, data });
    } else {
      await prisma.coupon.create({ data });
    }

    revalidatePath("/dashboard/marketing/coupons");
    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Lỗi lưu mã giảm giá" };
  }
}

// Xóa Coupon
export async function deleteCoupon(id: string) {
  try {
    await prisma.coupon.delete({ where: { id } });
    revalidatePath("/dashboard/marketing/coupons");
    return { success: true };
  } catch (error) {
    return { success: false, message: "Lỗi xóa mã giảm giá" };
  }
}
