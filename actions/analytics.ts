"use server";

import prisma from "@/lib/prisma";
import { eachDayOfInterval, format, startOfDay, endOfDay } from "date-fns";

export async function getAnalyticsData(from?: string, to?: string) {
  // Mặc định lấy 30 ngày gần nhất nếu không chọn
  const endDate = to ? endOfDay(new Date(to)) : endOfDay(new Date());
  const startDate = from
    ? startOfDay(new Date(from))
    : startOfDay(new Date(new Date().setDate(endDate.getDate() - 30)));

  try {
    // 1. Lấy tất cả đơn hàng trong khoảng thời gian (Đã thanh toán hoặc Đã giao)
    // Lưu ý: Tùy logic doanh nghiệp, ở đây ta tính các đơn "Thành công" hoặc "Đang xử lý", loại bỏ đơn Hủy/Trả.
    const orders = await prisma.order.findMany({
      where: {
        createdAt: { gte: startDate, lte: endDate },
        status: { notIn: ["CANCELLED", "RETURNED", "PENDING"] }, // Chỉ tính đơn đã chốt
      },
      select: {
        createdAt: true,
        finalAmount: true,
        id: true,
      },
    });

    // 2. Tổng hợp số liệu tổng quan
    const totalRevenue = orders.reduce(
      (sum: any, order: any) => sum + order.finalAmount,
      0
    );
    const totalOrders = orders.length;

    // 3. Xử lý dữ liệu cho Biểu đồ (Group theo ngày)
    // Tạo mảng tất cả các ngày trong khoảng chọn để đảm bảo biểu đồ liên tục (kể cả ngày không có đơn)
    const daysInterval = eachDayOfInterval({ start: startDate, end: endDate });

    const chartData = daysInterval.map((day) => {
      const dateStr = format(day, "yyyy-MM-dd");
      // Tìm các đơn trong ngày này
      const dailyOrders = orders.filter(
        (o: any) => format(o.createdAt, "yyyy-MM-dd") === dateStr
      );

      return {
        date: format(day, "dd/MM"), // Label trục X
        revenue: dailyOrders.reduce(
          (sum: any, o: any) => sum + o.finalAmount,
          0
        ),
        orders: dailyOrders.length,
      };
    });

    // 4. Lấy Top sản phẩm bán chạy trong khoảng thời gian
    const topProductsRaw = await prisma.orderItem.groupBy({
      by: ["productId", "productName"],
      where: {
        order: {
          createdAt: { gte: startDate, lte: endDate },
          status: { notIn: ["CANCELLED", "RETURNED", "PENDING"] },
        },
      },
      _sum: { quantity: true, price: true }, // price ở đây là tổng giá trị item đó đóng góp (nếu cần tính chính xác phải nhân quantity)
      orderBy: { _sum: { quantity: "desc" } },
      take: 10,
    });

    // Format lại dữ liệu top products
    const topProducts = topProductsRaw.map((item: any) => ({
      id: item.productId,
      name: item.productName,
      sold: item._sum.quantity || 0,
      // Do group by không tính tổng tiền (quantity * price) trực tiếp được trong 1 lệnh đơn giản của Prisma với SQLite/Mongo tùy DB,
      // nên ở đây ta tạm tính doanh thu ước tính hoặc query thêm nếu cần chính xác tuyệt đối.
      // Với dashboard cơ bản, số lượng bán (sold) là quan trọng nhất.
    }));

    return {
      summary: { totalRevenue, totalOrders },
      chartData,
      topProducts,
      dateRange: { from: startDate, to: endDate },
    };
  } catch (error) {
    console.error("Analytics Error:", error);
    return {
      summary: { totalRevenue: 0, totalOrders: 0 },
      chartData: [],
      topProducts: [],
      dateRange: { from: startDate, to: endDate },
    };
  }
}
