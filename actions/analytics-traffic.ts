"use server";

import prisma from "@/lib/prisma";
import { startOfDay, subDays, subMinutes } from "date-fns";
import { headers } from "next/headers";

// 1. TRACKING: Gọi hàm này mỗi khi khách vào trang
export async function trackVisit(path: string, sessionId: string) {
  try {
    const headerList = headers();
    const userAgent = headerList.get("user-agent") || "Unknown";

    // A. Cập nhật trạng thái Online
    await prisma.activeSession.upsert({
      where: { id: sessionId },
      update: { lastActive: new Date(), userAgent },
      create: { id: sessionId, lastActive: new Date(), userAgent },
    });

    // B. Ghi nhận lượt truy cập
    await prisma.webVisit.create({
      data: {
        path,
        device: userAgent.includes("Mobile") ? "Mobile" : "Desktop",
      },
    });

    return { success: true };
  } catch (error) {
    return { success: false };
  }
}

// 2. GET DATA: Lấy số liệu Online & Traffic
export async function getTrafficData() {
  try {
    // --- Đếm số người Online (Hoạt động trong 5 phút gần nhất) ---
    const fiveMinutesAgo = subMinutes(new Date(), 5);
    const onlineUsers = await prisma.activeSession.count({
      where: { lastActive: { gte: fiveMinutesAgo } },
    });

    // --- Thống kê lượt truy cập ---
    // 1. Hôm nay
    const today = startOfDay(new Date());
    const visitsToday = await prisma.webVisit.count({
      where: { createdAt: { gte: today } },
    });

    // 2. 7 ngày qua
    const sevenDaysAgo = subDays(new Date(), 7);
    const visitsLast7Days = await prisma.webVisit.findMany({
      where: { createdAt: { gte: sevenDaysAgo } },
      select: { createdAt: true },
    });

    // Gom nhóm dữ liệu 7 ngày (SỬA LỖI TẠI ĐÂY)
    const chartData = [];
    for (let i = 6; i >= 0; i--) {
      const date = subDays(new Date(), i);
      // Lấy chuỗi ngày YYYY-MM-DD chuẩn (VD: 2024-01-03)
      const targetDateStr = date.toISOString().split("T")[0];

      // Lọc an toàn hơn: Ép kiểu new Date() trước khi xử lý
      const count = visitsLast7Days.filter((v: any) => {
        if (!v.createdAt) return false;
        // Chuyển đổi an toàn dù v.createdAt là String hay Date
        const visitDate = new Date(v.createdAt);
        const visitDateStr = visitDate.toISOString().split("T")[0];
        return visitDateStr === targetDateStr;
      }).length;

      chartData.push({
        date: `${date.getDate()}/${date.getMonth() + 1}`,
        visits: count,
      });
    }

    return {
      onlineUsers,
      visitsToday,
      chartData,
    };
  } catch (error) {
    console.error("Traffic Data Error:", error);
    return { onlineUsers: 0, visitsToday: 0, chartData: [] };
  }
}
