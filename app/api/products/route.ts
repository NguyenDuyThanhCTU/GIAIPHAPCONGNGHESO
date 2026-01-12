import { NextRequest } from "next/server";
import prisma from "@/lib/prisma"; // Đảm bảo bạn đã export prisma client từ lib/prisma.ts
import { sendError, sendSuccess } from "@/lib/api-response";
import { getSession } from "@/lib/session";
import slugify from "slugify";

// GET: Lấy danh sách sản phẩm (Có phân trang & Lọc)
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "10");
  const search = searchParams.get("search") || "";
  const skip = (page - 1) * limit;

  try {
    // Query điều kiện
    const whereCondition = search
      ? {
          OR: [
            { name: { contains: search } }, // Tìm theo tên (MariaDB default case-insensitive)
            { sku: { contains: search } },
          ],
        }
      : {};

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where: whereCondition,
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
        include: {
          variants: true, // Lấy kèm biến thể để hiện số lượng/giá
          brand: true,
        },
      }),
      prisma.product.count({ where: whereCondition }),
    ]);

    return sendSuccess({
      products,
      pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    return sendError("Failed to fetch products", 500, error);
  }
}

// POST: Tạo sản phẩm mới kèm biến thể
export async function POST(req: NextRequest) {
  try {
    const user = await getSession();
    if (!user) return sendError("Unauthorized", 401);

    const body = await req.json();
    const {
      name,
      price,
      salePrice,
      description,
      content,
      thumbnail,
      images,
      brandId,
      variants,
      attributes,
    } = body;

    // Tạo slug tự động
    let slug = slugify(name, { lower: true, strict: true });

    // Check trùng slug
    const existingProduct = await prisma.product.findUnique({
      where: { slug },
    });
    if (existingProduct) {
      slug = `${slug}-${Date.now()}`;
    }

    // Dùng Transaction để tạo Product và Variants cùng lúc
    const result = await prisma.$transaction(async (tx: any) => {
      // 1. Tạo Product cha
      const newProduct = await tx.product.create({
        data: {
          name,
          slug,
          price,
          salePrice,
          description,
          content,
          thumbnail,
          images,
          brandId,
          sku: body.sku,
          isActive: true,
        },
      });

      // 2. Nếu có Variants (Sản phẩm có biến thể)
      if (variants && variants.length > 0) {
        for (const variant of variants) {
          await tx.productVariant.create({
            data: {
              productId: newProduct.id,
              sku: variant.sku,
              price: variant.price || price,
              stock: variant.stock || 0,
              // Đoạn này logic gắn attributes (Màu/Size) sẽ phức tạp hơn,
              // tạm thời mình lưu variant cơ bản trước.
            },
          });
        }
      }

      return newProduct;
    });

    // Ghi log hoạt động
    await prisma.auditLog.create({
      data: {
        action: "CREATE_PRODUCT",
        entityType: "Product",
        entityId: result.id,
        userId: user.id,
        details: `Created product: ${name}`,
      },
    });

    return sendSuccess(result, "Product created successfully", 201);
  } catch (error) {
    console.log(error);
    return sendError("Failed to create product", 500, error);
  }
}
