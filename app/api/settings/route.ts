//API Cài đặt hệ thống (System Settings)
//Đây là nơi lưu Logo, Tên Web, Hotline. Logic ở đây hơi khác: Chúng ta dùng upsert (nếu có rồi thì update, chưa có thì create) dựa trên key.

import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { sendError, sendSuccess } from "@/lib/api-response";
import { getSession } from "@/lib/session";

// GET: Lấy toàn bộ settings (đổi về dạng Object { key: value } cho frontend dễ dùng)
export async function GET() {
  try {
    const settings = await prisma.systemSetting.findMany();

    // Biến đổi array thành object: { site_name: "ABC", logo: "..." }
    const settingsMap = settings.reduce((acc: any, curr: any) => {
      acc[curr.key] = curr.value;
      return acc;
    }, {} as Record<string, string | null>);

    return sendSuccess(settingsMap);
  } catch (error) {
    return sendError("Failed", 500);
  }
}

// POST: Lưu settings (Nhận vào 1 mảng các setting)
export async function POST(req: NextRequest) {
  try {
    const user = await getSession();
    if (!user || user.role !== "ADMIN") return sendError("Forbidden", 403);

    const body = await req.json();
    // body structure: { site_name: "ABC", hotline: "0999..." }

    const updates = Object.entries(body).map(([key, value]) => {
      return prisma.systemSetting.upsert({
        where: { key },
        update: { value: String(value) },
        create: {
          key,
          value: String(value),
          group: "general", // Default group
        },
      });
    });

    // Chạy tất cả lệnh update cùng lúc
    await prisma.$transaction(updates);

    return sendSuccess(null, "Settings saved successfully");
  } catch (error) {
    return sendError("Failed to save settings", 500, error);
  }
}
