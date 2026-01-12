"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// Lấy danh sách hóa đơn
export async function getInvoices({
  page = 1,
  limit = 10,
  query,
}: {
  page?: number;
  limit?: number;
  query?: string;
}) {
  const skip = (page - 1) * limit;

  // Chỉ lấy đơn đã thanh toán hoặc đã giao thành công
  const where: any = {
    OR: [{ paymentStatus: "PAID" }, { status: "DELIVERED" }],
  };

  if (query) {
    where.AND = {
      OR: [
        { code: { contains: query } },
        { customerName: { contains: query } },
        { invoiceNumber: { contains: query } },
        { taxId: { contains: query } },
      ],
    };
  }

  try {
    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          code: true,
          customerName: true,
          totalAmount: true,
          finalAmount: true,
          paymentStatus: true,
          createdAt: true,
          // Thông tin hóa đơn
          taxId: true,
          companyName: true,
          invoiceNumber: true,
          invoiceDate: true,
          // Lấy items để in
          items: {
            select: { productName: true, quantity: true, price: true },
          },
        },
        skip,
        take: limit,
      }),
      prisma.order.count({ where }),
    ]);

    return { orders, total, totalPages: Math.ceil(total / limit) };
  } catch (error) {
    console.error("Lỗi lấy hóa đơn:", error);
    return { orders: [], total: 0, totalPages: 0 };
  }
}

// Cập nhật thông tin xuất hóa đơn (Issue Invoice)
export async function issueInvoice(formData: FormData) {
  const id = formData.get("id") as string;
  const invoiceNumber = formData.get("invoiceNumber") as string;
  const taxId = formData.get("taxId") as string;
  const companyName = formData.get("companyName") as string;
  const companyAddress = formData.get("companyAddress") as string;

  try {
    await prisma.order.update({
      where: { id },
      data: {
        invoiceNumber,
        invoiceDate: new Date(), // Ghi nhận ngày xuất là hôm nay
        taxId,
        companyName,
        companyAddress,
      },
    });

    revalidatePath("/dashboard/orders/invoices");
    return { success: true };
  } catch (error) {
    return { success: false, message: "Lỗi xuất hóa đơn" };
  }
}
