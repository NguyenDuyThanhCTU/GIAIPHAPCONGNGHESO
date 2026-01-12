import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { sendError, sendSuccess } from "@/lib/api-response";
import { getSession } from "@/lib/session";

// GET: Chi tiết đơn hàng
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const order = await prisma.order.findUnique({
      where: { id: params.id },
      include: { items: true, customer: true },
    });
    if (!order) return sendError("Order not found", 404);
    return sendSuccess(order);
  } catch (error) {
    return sendError("Error", 500);
  }
}

// PATCH: Cập nhật trạng thái đơn hàng (Duyệt đơn, Hủy đơn)
export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getSession();
    if (!user) return sendError("Unauthorized", 401);

    const body = await req.json();
    const { status, paymentStatus } = body; // Ví dụ: status = 'SHIPPING'

    const updatedOrder = await prisma.order.update({
      where: { id: params.id },
      data: {
        status,
        paymentStatus,
        handlerId: user.id, // Ghi nhận nhân viên nào xử lý đơn này
      },
    });

    // Ghi log
    await prisma.auditLog.create({
      data: {
        action: "UPDATE_ORDER_STATUS",
        entityType: "Order",
        entityId: params.id,
        userId: user.id,
        details: `Changed status to ${status}`,
      },
    });

    return sendSuccess(updatedOrder, "Order status updated");
  } catch (error) {
    return sendError("Failed to update order", 500, error);
  }
}
