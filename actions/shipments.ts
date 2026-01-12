"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// Lấy danh sách vận đơn
export async function getShipmentOrders({
  page = 1,
  limit = 10,
  status, // PROCESSING, SHIPPING, DELIVERED
  query,
}: {
  page?: number;
  limit?: number;
  status?: string;
  query?: string;
}) {
  const skip = (page - 1) * limit;
  const where: any = {};

  // Nếu không chọn status cụ thể, mặc định lấy các trạng thái liên quan vận chuyển
  if (status && status !== "ALL") {
    where.status = status;
  } else {
    where.status = { in: ["PROCESSING", "SHIPPING", "DELIVERED"] };
  }

  if (query) {
    where.OR = [
      { code: { contains: query } },
      { customerName: { contains: query } },
      { trackingCode: { contains: query } },
    ];
  }

  try {
    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        orderBy: { updatedAt: "desc" }, // Sắp xếp theo cập nhật mới nhất
        select: {
          id: true,
          code: true,
          customerName: true,
          customerPhone: true,
          shippingAddress: true,
          status: true,
          carrier: true, // Mới
          trackingCode: true,
          totalAmount: true,
          paymentMethod: true, // Để biết có thu COD không
          createdAt: true,
        },
        skip,
        take: limit,
      }),
      prisma.order.count({ where }),
    ]);

    return { orders, total, totalPages: Math.ceil(total / limit) };
  } catch (error) {
    console.error("Lỗi lấy vận đơn:", error);
    return { orders: [], total: 0, totalPages: 0 };
  }
}

// Cập nhật thông tin vận chuyển nhanh
export async function updateShipmentInfo(formData: FormData) {
  const id = formData.get("id") as string;
  const carrier = formData.get("carrier") as string;
  const trackingCode = formData.get("trackingCode") as string;

  // Logic: Nếu nhập mã vận đơn mà đơn đang là PROCESSING -> Tự động chuyển sang SHIPPING
  const autoStatus = formData.get("autoStatus") === "true";

  try {
    const data: any = { carrier, trackingCode };

    if (autoStatus) {
      data.status = "SHIPPING";
    }

    await prisma.order.update({
      where: { id },
      data,
    });

    revalidatePath("/dashboard/orders/shipments");
    return { success: true };
  } catch (error) {
    return { success: false, message: "Lỗi cập nhật vận đơn" };
  }
}
