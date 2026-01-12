"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// Lấy danh sách bình luận
export async function getComments({
  page = 1,
  limit = 10,
  status,
}: {
  page?: number;
  limit?: number;
  status?: string;
}) {
  const skip = (page - 1) * limit;
  const where: any = {};

  if (status && status !== "ALL") {
    where.status = status;
  }

  try {
    const [comments, total] = await Promise.all([
      prisma.comment.findMany({
        where,
        include: {
          user: {
            select: { name: true, email: true, avatar: true },
          },
          product: { select: { name: true, image: true, slug: true } },
          parent: {
            select: {
              content: true,
              user: { select: { name: true } },
              guestName: true, // Lấy thêm tên khách của comment cha (nếu có)
            },
          }, // Lấy thông tin comment cha (nếu là reply)
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.comment.count({ where }),
    ]);

    return { comments, total, totalPages: Math.ceil(total / limit) };
  } catch (error) {
    console.error("Lỗi lấy comments:", error);
    return { comments: [], total: 0, totalPages: 0 };
  }
}

// Update trạng thái
export async function updateCommentStatus(
  id: string,
  status: "APPROVED" | "HIDDEN"
) {
  try {
    await prisma.comment.update({ where: { id }, data: { status } });
    revalidatePath("/dashboard/feedback/comments");
    return { success: true };
  } catch (error) {
    return { success: false, message: "Lỗi cập nhật" };
  }
}

// Xóa bình luận
export async function deleteComment(id: string) {
  try {
    await prisma.comment.delete({ where: { id } });
    revalidatePath("/dashboard/feedback/comments");
    return { success: true };
  } catch (error) {
    return { success: false, message: "Lỗi xóa bình luận" };
  }
}

// (Tùy chọn) Admin trả lời bình luận
export async function replyComment(
  parentId: string,
  productId: string,
  content: string,
  userId: string
) {
  try {
    await prisma.comment.create({
      data: {
        content,
        productId,
        userId,
        parentId,
        status: "APPROVED", // Admin trả lời thì auto hiện
      },
    });
    revalidatePath("/dashboard/feedback/comments");
    return { success: true };
  } catch (error) {
    return { success: false, message: "Lỗi gửi trả lời" };
  }
}
