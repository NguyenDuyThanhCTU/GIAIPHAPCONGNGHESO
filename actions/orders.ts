"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
// import { revalidatePath } from "next/cache"; // Dùng khi update

export async function getOrders({
  page = 1,
  limit = 10,
  status,
  query,
}: {
  page?: number;
  limit?: number;
  status?: string;
  query?: string;
}) {
  const skip = (page - 1) * limit;
  const where: any = {};

  // Lọc theo trạng thái
  if (status && status !== "ALL") {
    where.status = status;
  }

  // Tìm kiếm (Mã đơn, Tên khách, SĐT)
  if (query) {
    where.OR = [
      { code: { contains: query } },
      { customerName: { contains: query } },
      { customerPhone: { contains: query } },
    ];
  }

  try {
    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        orderBy: { createdAt: "desc" },
        // Chỉ lấy các trường cần thiết để hiển thị danh sách cho nhẹ
        select: {
          id: true,
          code: true,
          customerName: true,
          finalAmount: true,
          status: true,
          paymentStatus: true,
          createdAt: true,
          items: {
            take: 1, // Lấy 1 sp làm đại diện hiển thị
            select: { productName: true },
          },
          _count: { select: { items: true } }, // Đếm tổng số món
        },
        skip,
        take: limit,
      }),
      prisma.order.count({ where }),
    ]);

    return { orders, total, totalPages: Math.ceil(total / limit) };
  } catch (error) {
    console.error("Lỗi lấy danh sách đơn hàng:", error);
    return { orders: [], total: 0, totalPages: 0 };
  }
}

export async function searchProductsForOrder(query: string) {
  if (!query) return [];

  const products = await prisma.product.findMany({
    where: {
      OR: [{ name: { contains: query } }, { sku: { contains: query } }],
      status: "ACTIVE", // Chỉ bán sp đang hoạt động
    },
    include: { variants: true },
    take: 10,
  });

  // Làm phẳng dữ liệu: Tách SP biến thể thành từng item riêng lẻ để dễ chọn
  const sellableItems: any[] = [];

  products.forEach((p: any) => {
    if (p.type === "SIMPLE") {
      sellableItems.push({
        id: p.id, // Dùng làm unique key khi chọn
        productId: p.id,
        variantId: null,
        name: p.name,
        sku: p.sku,
        price: p.salePrice || p.price,
        stock: p.stock,
        image: p.image,
      });
    } else {
      p.variants.forEach((v: any) => {
        sellableItems.push({
          id: v.id, // Dùng ID biến thể làm key
          productId: p.id,
          variantId: v.id,
          name: v.name || `${p.name} (Biến thể)`,
          sku: v.sku,
          price: v.salePrice || v.price,
          stock: v.stock,
          image: v.image || p.image,
        });
      });
    }
  });

  return sellableItems;
}

// 2. Tạo đơn hàng thủ công
export async function createManualOrder(formData: FormData) {
  try {
    // Thông tin khách
    const customerName = formData.get("customerName") as string;
    const customerPhone = formData.get("customerPhone") as string;
    const shippingAddress = formData.get("shippingAddress") as string;
    const note = formData.get("note") as string;
    const paymentMethod = formData.get("paymentMethod") as string; // CASH, BANKING...
    const paymentStatus = formData.get("paymentStatus") as "PENDING" | "PAID";

    // Tài chính
    const shippingFee = parseFloat(formData.get("shippingFee") as string) || 0;
    const discountAmount =
      parseFloat(formData.get("discountAmount") as string) || 0;

    // Danh sách sản phẩm
    const itemsJson = formData.get("items") as string;
    const items = itemsJson ? JSON.parse(itemsJson) : []; // [{ productId, variantId, quantity, price, name }]

    if (items.length === 0)
      return { success: false, message: "Chưa chọn sản phẩm nào!" };

    // Tính tổng tiền hàng (Tính lại ở server cho an toàn hoặc tin client nếu là admin tool)
    // Ở đây ta tin admin gửi lên price đúng, nhưng tính tổng lại
    const totalAmount = items.reduce(
      (sum: number, item: any) => sum + item.price * item.quantity,
      0
    );
    const finalAmount = totalAmount + shippingFee - discountAmount;

    // Tạo mã đơn hàng ngẫu nhiên (VD: ORD-123456)
    const code = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;

    await prisma.$transaction(async (tx: any) => {
      // 1. Tạo đơn hàng
      const order = await tx.order.create({
        data: {
          code,
          customerName,
          customerPhone,
          shippingAddress,
          note,
          totalAmount,
          shippingFee,
          discountAmount,
          finalAmount,
          paymentMethod,
          paymentStatus,
          status: paymentStatus === "PAID" ? "PROCESSING" : "PENDING", // Nếu đã trả tiền thì chuyển sang xử lý luôn

          items: {
            create: items.map((item: any) => ({
              productId: item.productId,
              variantId: item.variantId,
              productName: item.name,
              price: item.price,
              quantity: item.quantity,
            })),
          },
        },
      });

      // 2. Trừ tồn kho
      for (const item of items) {
        if (item.variantId) {
          await tx.productVariant.update({
            where: { id: item.variantId },
            data: { stock: { decrement: item.quantity } },
          });
        } else {
          await tx.product.update({
            where: { id: item.productId },
            data: { stock: { decrement: item.quantity } },
          });
        }
      }
    });

    revalidatePath("/dashboard/orders");
    return { success: true };
  } catch (error) {
    console.error("Create Order Error:", error);
    return { success: false, message: "Lỗi tạo đơn hàng (Có thể do hết hàng)" };
  }
}

// 3. Lấy chi tiết đơn hàng
export async function getOrderById(id: string) {
  try {
    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        items: {
          include: {
            product: { select: { image: true, sku: true } }, // Lấy thêm ảnh gốc để hiển thị
            variant: { select: { image: true, sku: true } }, // Lấy ảnh biến thể
          },
        },
        user: { select: { name: true, email: true } }, // Lấy info user nếu có login
      },
    });
    return order;
  } catch (error) {
    return null;
  }
}

// 4. Cập nhật đơn hàng (Status & Payment)
export async function updateOrder(formData: FormData) {
  const id = formData.get("id") as string;
  const status = formData.get("status") as any;
  const paymentStatus = formData.get("paymentStatus") as any;
  const trackingCode = formData.get("trackingCode") as string;

  try {
    // Lấy đơn hàng cũ để so sánh trạng thái
    const oldOrder = await prisma.order.findUnique({
      where: { id },
      include: { items: true },
    });

    if (!oldOrder) return { success: false, message: "Đơn hàng không tồn tại" };

    await prisma.$transaction(async (tx: any) => {
      // LOGIC KHO HÀNG (QUAN TRỌNG)
      // 1. Nếu đơn đang hủy -> Chuyển sang trạng thái khác (Khôi phục lại đơn) => Phải TRỪ kho lại
      if (oldOrder.status === "CANCELLED" && status !== "CANCELLED") {
        for (const item of oldOrder.items) {
          if (item.variantId) {
            await tx.productVariant.update({
              where: { id: item.variantId },
              data: { stock: { decrement: item.quantity } },
            });
          } else {
            await tx.product.update({
              where: { id: item.productId },
              data: { stock: { decrement: item.quantity } },
            });
          }
        }
      }
      // 2. Nếu đơn đang bình thường -> Chuyển sang HỦY (Khách boom hàng) => Phải CỘNG kho lại (Hoàn kho)
      else if (oldOrder.status !== "CANCELLED" && status === "CANCELLED") {
        for (const item of oldOrder.items) {
          if (item.variantId) {
            await tx.productVariant.update({
              where: { id: item.variantId },
              data: { stock: { increment: item.quantity } },
            });
          } else {
            await tx.product.update({
              where: { id: item.productId },
              data: { stock: { increment: item.quantity } },
            });
          }
        }
      }

      // Cập nhật thông tin
      await tx.order.update({
        where: { id },
        data: {
          status,
          paymentStatus,
          trackingCode,
        },
      });
    });

    revalidatePath(`/dashboard/orders/${id}`);
    revalidatePath("/dashboard/orders");
    return { success: true };
  } catch (error) {
    console.error("Update Order Error:", error);
    return { success: false, message: "Lỗi cập nhật đơn hàng" };
  }
}
