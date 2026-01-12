import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { sendError, sendSuccess } from "@/lib/api-response";
import { getSession } from "@/lib/session";

export async function GET(req: NextRequest) {
  try {
    const user = await getSession();
    if (!user) return sendError("Unauthorized", 401);

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status"); // Lọc theo trạng thái
    const page = parseInt(searchParams.get("page") || "1");
    const limit = 10;
    const skip = (page - 1) * limit;

    const whereCondition = status ? { status: status as any } : {};

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where: whereCondition,
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
        include: {
          items: true, // Lấy chi tiết sản phẩm mua
          customer: true,
        },
      }),
      prisma.order.count({ where: whereCondition }),
    ]);

    return sendSuccess({
      orders,
      pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    return sendError("Failed to fetch orders", 500, error);
  }
}
