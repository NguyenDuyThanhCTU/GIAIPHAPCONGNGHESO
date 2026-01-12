"use server";

import prisma from "@/lib/prisma";
import { format, subDays } from "date-fns";

export async function getDashboardData() {
  try {
    // 1. Lấy số liệu tổng quan (Cards)
    const [totalRevenueResult, totalOrders, totalCustomers, totalProducts] =
      await Promise.all([
        // Tính tổng doanh thu (chỉ tính đơn đã thanh toán hoặc đã giao)
        prisma.order.aggregate({
          _sum: { finalAmount: true },
          where: { status: { in: ["DELIVERED", "SHIPPING", "PROCESSING"] } }, // Tùy logic doanh thu của bạn
        }),
        prisma.order.count(),
        prisma.user.count({ where: { role: "EDITOR" } }), // Giả sử bạn có role
        prisma.product.count({ where: { status: "ACTIVE" } }),
      ]);

    const totalRevenue = totalRevenueResult._sum.finalAmount || 0;

    // 2. Lấy đơn hàng gần đây (5 đơn)
    const recentOrders = await prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        code: true,
        customerName: true,
        finalAmount: true,
        status: true,
        createdAt: true,
        user: { select: { avatar: true } },
      },
    });

    // 3. Lấy dữ liệu biểu đồ (7 ngày gần nhất)
    const chartData = [];
    for (let i = 6; i >= 0; i--) {
      const date = subDays(new Date(), i);
      const startOfDay = new Date(date.setHours(0, 0, 0, 0));
      const endOfDay = new Date(date.setHours(23, 59, 59, 999));

      const revenue = await prisma.order.aggregate({
        _sum: { finalAmount: true },
        where: {
          createdAt: { gte: startOfDay, lte: endOfDay },
          status: { not: "CANCELLED" }, // Không tính đơn hủy
        },
      });

      chartData.push({
        name: format(startOfDay, "dd/MM"), // Label trục X (VD: 02/01)
        total: revenue._sum.finalAmount || 0,
      });
    }

    // 4. Lấy sản phẩm bán chạy (Top 5 theo số lượng bán)
    // Lưu ý: Prisma chưa hỗ trợ sort theo relation aggregate tốt, nên ta query bảng OrderItem
    const topProductsRaw = await prisma.orderItem.groupBy({
      by: ["productId"],
      _sum: { quantity: true },
      orderBy: { _sum: { quantity: "desc" } },
      take: 5,
    });

    // Lấy thông tin chi tiết sản phẩm từ ID
    const topProducts = await Promise.all(
      topProductsRaw.map(async (item: any) => {
        const product = await prisma.product.findUnique({
          where: { id: item.productId },
          select: { name: true, image: true, price: true },
        });
        return {
          ...product,
          sold: item._sum.quantity || 0,
        };
      })
    );

    return {
      totalRevenue,
      totalOrders,
      totalCustomers,
      totalProducts,
      recentOrders,
      chartData,
      topProducts,
    };
  } catch (error) {
    console.error("Dashboard Error:", error);
    return {
      totalRevenue: 0,
      totalOrders: 0,
      totalCustomers: 0,
      totalProducts: 0,
      recentOrders: [],
      chartData: [],
      topProducts: [],
    };
  }
}
