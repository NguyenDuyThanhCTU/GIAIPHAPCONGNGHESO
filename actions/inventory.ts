"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// Định nghĩa kiểu dữ liệu phẳng cho Kho
export type InventoryItem = {
  id: string;
  name: string;
  sku: string | null;
  stock: number;
  price: number;
  image: string | null;
  type: "PRODUCT" | "VARIANT"; // Để biết đường update vào bảng nào
  productName?: string; // Tên gốc (dùng cho biến thể)
};

export async function getInventoryItems({
  query = "",
  page = 1,
  limit = 20, // List kho thường dài, nên limit cao hơn
}: {
  query?: string;
  page?: number;
  limit?: number;
}) {
  // Logic tìm kiếm hơi phức tạp vì phải tìm cả Product và Variant
  // Để đơn giản và hiệu quả, ta sẽ fetch Product trước rồi lọc ở code (hoặc query song song)
  // Ở đây tôi chọn cách fetch Product (kèm Variant) rồi làm phẳng.

  const where: any = {};
  if (query) {
    where.OR = [{ name: { contains: query } }, { sku: { contains: query } }];
  }

  const products = await prisma.product.findMany({
    where,
    include: {
      variants: true,
      category: true,
    },
    orderBy: { createdAt: "desc" },
    // Lưu ý: Phân trang ở đây là phân trang theo Product cha.
    // Nếu muốn phân trang chính xác từng item kho thì cần viết Raw SQL hoặc logic phức tạp hơn.
    // Tạm thời phân trang theo Product cha cho đơn giản.
    skip: (page - 1) * limit,
    take: limit,
  });

  const totalProducts = await prisma.product.count({ where });

  // --- LÀM PHẲNG DỮ LIỆU (FLATTENING) ---
  let inventoryItems: InventoryItem[] = [];

  products.forEach((p: any) => {
    if (p.type === "SIMPLE") {
      inventoryItems.push({
        id: p.id,
        name: p.name,
        sku: p.sku,
        stock: p.stock,
        price: p.price,
        image: p.image,
        type: "PRODUCT",
      });
    } else if (p.type === "VARIABLE") {
      p.variants.forEach((v: any) => {
        inventoryItems.push({
          id: v.id,
          name: v.name || `${p.name} (Biến thể)`, // Nếu variant ko có tên riêng thì ghép tên
          sku: v.sku,
          stock: v.stock,
          price: v.price,
          image: v.image || p.image, // Nếu variant ko có ảnh thì lấy ảnh cha
          type: "VARIANT",
          productName: p.name,
        });
      });
    }
  });

  // Nếu có query, có thể cần filter lại list inventoryItems (nếu tìm theo sku biến thể)
  if (query) {
    const lowerQuery = query.toLowerCase();
    inventoryItems = inventoryItems.filter(
      (item) =>
        item.name.toLowerCase().includes(lowerQuery) ||
        (item.sku && item.sku.toLowerCase().includes(lowerQuery))
    );
  }

  return {
    items: inventoryItems,
    total: totalProducts, // Số lượng cha
    totalPages: Math.ceil(totalProducts / limit),
  };
}

// CẬP NHẬT NHANH SỐ LƯỢNG
export async function updateQuickStock(
  id: string,
  type: "PRODUCT" | "VARIANT",
  newStock: number
) {
  try {
    if (type === "PRODUCT") {
      await prisma.product.update({
        where: { id },
        data: { stock: newStock },
      });
    } else {
      await prisma.productVariant.update({
        where: { id },
        data: { stock: newStock },
      });
    }
    revalidatePath("/dashboard/products/inventory");
    // Revalidate cả danh sách sản phẩm để đồng bộ
    revalidatePath("/dashboard/products");
    return { success: true };
  } catch (error) {
    return { success: false, message: "Lỗi cập nhật kho" };
  }
}
