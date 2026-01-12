"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// Lấy danh sách Flash Sale
export async function getFlashSales() {
  return await prisma.flashSale.findMany({
    orderBy: { startTime: "desc" },
    include: {
      _count: { select: { items: true } },
    },
  });
}

// Tìm kiếm sản phẩm để thêm vào Flash Sale
export async function searchProductsForSale(query: string) {
  if (!query) return [];
  return await prisma.product.findMany({
    where: {
      OR: [
        { name: { contains: query } }, // Bỏ mode 'insensitive' nếu lỗi database không hỗ trợ
        { sku: { contains: query } },
      ],
      status: "ACTIVE", // Chỉ lấy sp đang hoạt động
    },
    select: {
      id: true,
      name: true,
      image: true,
      price: true,
      stock: true,
      sku: true,
    },
    take: 10,
  });
}

// Thêm hoặc Sửa Flash Sale
export async function upsertFlashSale(formData: FormData) {
  const id = formData.get("id") as string;
  const name = formData.get("name") as string;
  const startTime = new Date(formData.get("startTime") as string);
  const endTime = new Date(formData.get("endTime") as string);
  const isActive = formData.get("isActive") === "true";

  // Lấy danh sách items từ JSON
  const itemsJson = formData.get("items") as string;
  const itemsData = itemsJson ? JSON.parse(itemsJson) : []; // Array<{ productId, salePrice, stock }>

  try {
    if (endTime <= startTime) {
      return {
        success: false,
        message: "Thời gian kết thúc phải sau thời gian bắt đầu!",
      };
    }

    const data = { name, startTime, endTime, isActive };

    // Dùng Transaction để cập nhật nhất quán
    await prisma.$transaction(async (tx: any) => {
      let flashSaleId = id;

      if (id) {
        // UPDATE: Update info -> Xóa items cũ -> Tạo items mới
        await tx.flashSale.update({ where: { id }, data });
        await tx.flashSaleItem.deleteMany({ where: { flashSaleId: id } });
      } else {
        // CREATE
        const newSale = await tx.flashSale.create({ data });
        flashSaleId = newSale.id;
      }

      // Tạo items mới
      if (itemsData.length > 0) {
        await tx.flashSaleItem.createMany({
          data: itemsData.map((item: any) => ({
            flashSaleId: flashSaleId,
            productId: item.productId,
            salePrice: parseFloat(item.salePrice),
            stock: parseInt(item.stock),
            sold: 0,
          })),
        });
      }
    });

    revalidatePath("/dashboard/marketing/flash-sale");
    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Lỗi lưu chương trình Flash Sale" };
  }
}

// Xóa Flash Sale
export async function deleteFlashSale(id: string) {
  try {
    await prisma.flashSale.delete({ where: { id } });
    revalidatePath("/dashboard/marketing/flash-sale");
    return { success: true };
  } catch (error) {
    return { success: false, message: "Lỗi xóa chương trình" };
  }
}

// Lấy chi tiết Flash Sale để sửa
export async function getFlashSaleById(id: string) {
  return await prisma.flashSale.findUnique({
    where: { id },
    include: {
      items: {
        include: {
          product: {
            select: { name: true, image: true, price: true, sku: true },
          },
        },
      },
    },
  });
}
