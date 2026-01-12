// API Thống kê Dashboard (Analytics)

import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { sendError, sendSuccess } from "@/lib/api-response";
import { getSession } from "@/lib/session";

export async function GET(req: NextRequest) {
  try {
    const user = await getSession();
    if (!user) return sendError("Unauthorized", 401);

    // Chạy song song các câu lệnh đếm để tối ưu tốc độ
    const [totalOrders, totalProducts, totalRevenueData, recentOrders] =
      await Promise.all([
        prisma.order.count(),
        prisma.product.count(),
        prisma.order.aggregate({
          _sum: { totalAmount: true },
          where: { status: "COMPLETED" }, // Chỉ tính tiền đơn đã thành công
        }),
        prisma.order.findMany({
          take: 5,
          orderBy: { createdAt: "desc" },
          include: { customer: true },
        }),
      ]);

    const stats = {
      totalOrders,
      totalProducts,
      revenue: totalRevenueData._sum.totalAmount || 0,
      recentOrders,
    };

    return sendSuccess(stats);
  } catch (error) {
    return sendError("Failed to fetch analytics", 500, error);
  }
}
