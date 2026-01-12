"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// Lấy danh sách đánh giá
export async function getReviews({
  page = 1,
  limit = 10,
  status,
}: {
  page?: number;
  limit?: number;
  status?: string; // ALL, PENDING, APPROVED, HIDDEN
}) {
  const skip = (page - 1) * limit;
  const where: any = {};

  if (status && status !== "ALL") {
    where.status = status;
  }

  try {
    const [reviews, total] = await Promise.all([
      prisma.review.findMany({
        where,
        include: {
          user: {
            select: { name: true, email: true, avatar: true },
          }, // Lấy info user (lưu ý avatar/image tùy db của bạn)
          product: { select: { name: true, image: true, slug: true } }, // Lấy info product
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.review.count({ where }),
    ]);

    return { reviews, total, totalPages: Math.ceil(total / limit) };
  } catch (error) {
    console.error("Lỗi lấy reviews:", error);
    return { reviews: [], total: 0, totalPages: 0 };
  }
}

// Cập nhật trạng thái (Duyệt / Ẩn)
export async function updateReviewStatus(
  id: string,
  status: "APPROVED" | "HIDDEN" | "PENDING"
) {
  try {
    await prisma.review.update({
      where: { id },
      data: { status },
    });
    revalidatePath("/dashboard/feedback/reviews");
    return { success: true };
  } catch (error) {
    return { success: false, message: "Lỗi cập nhật trạng thái" };
  }
}

// Xóa đánh giá
export async function deleteReview(id: string) {
  try {
    await prisma.review.delete({ where: { id } });
    revalidatePath("/dashboard/feedback/reviews");
    return { success: true };
  } catch (error) {
    return { success: false, message: "Lỗi xóa đánh giá" };
  }
}
