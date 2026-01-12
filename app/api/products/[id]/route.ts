import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { sendError, sendSuccess } from "@/lib/api-response";
import { getSession } from "@/lib/session";

// GET: Lấy chi tiết 1 sản phẩm
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const product = await prisma.product.findUnique({
      where: { id: params.id },
      include: { variants: true, brand: true },
    });
    if (!product) return sendError("Product not found", 404);
    return sendSuccess(product);
  } catch (error) {
    return sendError("Error", 500);
  }
}

// DELETE: Xóa sản phẩm
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getSession();
    if (!user) return sendError("Unauthorized", 401);

    await prisma.product.delete({
      where: { id: params.id },
    });

    // Ghi log
    await prisma.auditLog.create({
      data: {
        action: "DELETE_PRODUCT",
        entityType: "Product",
        entityId: params.id,
        userId: user.id,
      },
    });

    return sendSuccess(null, "Product deleted");
  } catch (error) {
    return sendError("Failed to delete", 500, error);
  }
}
