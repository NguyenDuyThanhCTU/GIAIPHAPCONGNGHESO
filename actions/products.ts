"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import slugify from "slugify";

// Lấy danh sách sản phẩm (để hiển thị sau này)
export async function getProducts({
  query = "",
  page = 1,
  limit = 10,
}: {
  query?: string;
  page?: number;
  limit?: number;
}) {
  const skip = (page - 1) * limit;

  // Điều kiện lọc
  const where: any = {};
  if (query) {
    where.OR = [
      { name: { contains: query } }, // Tìm theo tên
      { sku: { contains: query } }, // Tìm theo SKU
    ];
  }

  try {
    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: {
          category: { select: { title: true } }, // Lấy tên danh mục
          brand: { select: { name: true } }, // Lấy tên thương hiệu
          variants: true, // Lấy biến thể để tính giá/kho
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.product.count({ where }),
    ]);

    return { products, total, totalPages: Math.ceil(total / limit) };
  } catch (error) {
    console.error("Error fetching products:", error);
    return { products: [], total: 0, totalPages: 0 };
  }
}

// MỚI: Xóa sản phẩm
export async function deleteProduct(id: string) {
  try {
    // Xóa sản phẩm (Prisma sẽ tự động xóa các variants nhờ onDelete: Cascade đã config trong schema)
    await prisma.product.delete({ where: { id } });
    revalidatePath("/dashboard/products");
    return { success: true };
  } catch (error) {
    console.error("Delete Error:", error);
    return { success: false, message: "Lỗi khi xóa sản phẩm" };
  }
}
// Lấy dữ liệu cần thiết cho form (Categories, Brands, Attributes)
export async function getProductFormData() {
  const [categories, brands, attributes] = await Promise.all([
    prisma.productCategory.findMany({ orderBy: { title: "asc" } }),
    prisma.brand.findMany({ orderBy: { name: "asc" } }),
    prisma.attribute.findMany({
      include: { values: true },
      orderBy: { name: "asc" },
    }),
  ]);
  return { categories, brands, attributes };
}

// TẠO SẢN PHẨM MỚI
export async function createProduct(formData: FormData) {
  try {
    const name = formData.get("name") as string;
    const slugRaw = formData.get("slug") as string;
    const slug = slugRaw
      ? slugify(slugRaw, { lower: true, locale: "vi" })
      : slugify(name, { lower: true, locale: "vi" });

    // Check trùng slug
    const exist = await prisma.product.findUnique({ where: { slug } });
    if (exist)
      return { success: false, message: "Tên sản phẩm (Slug) đã tồn tại!" };

    // 1. Lấy dữ liệu biến thể & Gallery
    const variantsJson = formData.get("variants") as string;
    const variantsData = variantsJson ? JSON.parse(variantsJson) : [];

    const galleryJson = formData.get("gallery") as string; // Lấy chuỗi JSON gallery

    // 2. Tự động xác định Type
    // Nếu có mảng variants > 0 -> VARIABLE, ngược lại -> SIMPLE
    const type = variantsData.length > 0 ? "VARIABLE" : "SIMPLE";

    const status = formData.get("status") as "DRAFT" | "ACTIVE";
    const description = formData.get("description") as string;
    const shortDesc = formData.get("shortDesc") as string;
    const categoryId = formData.get("categoryId") as string;
    const brandId = formData.get("brandId") as string;
    const image = formData.get("image") as string;
    const selectedAttributes = formData.get("selectedAttributes") as string;

    const price = parseFloat(formData.get("price") as string) || 0;
    const salePrice = formData.get("salePrice")
      ? parseFloat(formData.get("salePrice") as string)
      : null;
    const stock = parseInt(formData.get("stock") as string) || 0;
    const sku = formData.get("sku") as string;

    await prisma.product.create({
      data: {
        name,
        slug,
        type,
        status,
        description,
        shortDesc,
        image,
        gallery: galleryJson, // Lưu gallery

        // Nếu là SIMPLE thì lưu giá/kho vào bảng Product
        // Nếu là VARIABLE thì giá/kho ở bảng Product để mặc định (hoặc lấy min/max sau này), ở đây ta cứ lưu giá gốc vào để sort
        sku: sku,
        price: price,
        salePrice: salePrice,
        stock: stock,

        categoryId: categoryId || null,
        brandId: brandId || null,
        selectedAttributes: type === "VARIABLE" ? selectedAttributes : null,

        // Tạo biến thể
        variants:
          type === "VARIABLE" && variantsData.length > 0
            ? {
                create: variantsData.map((v: any) => ({
                  name: `${name} - ${Object.values(v.options).join(" - ")}`,
                  price: parseFloat(v.price) || price,
                  salePrice: v.salePrice ? parseFloat(v.salePrice) : null,
                  stock: parseInt(v.stock) || 0,
                  sku: v.sku,
                  options: JSON.stringify(v.options),
                  image: v.image || image,
                })),
              }
            : undefined,
      },
    });

    revalidatePath("/dashboard/products");
    return { success: true };
  } catch (error) {
    console.error("Create Product Error:", error);
    return { success: false, message: "Lỗi khi tạo sản phẩm" };
  }
}

export async function getProductById(id: string) {
  return await prisma.product.findUnique({
    where: { id },
    include: {
      variants: true, // Lấy kèm biến thể
    },
  });
}

// MỚI: Cập nhật sản phẩm
export async function updateProduct(formData: FormData) {
  try {
    const id = formData.get("id") as string;
    const name = formData.get("name") as string;
    const slugRaw = formData.get("slug") as string;
    const slug = slugRaw
      ? slugify(slugRaw, { lower: true, locale: "vi" })
      : slugify(name, { lower: true, locale: "vi" });

    // Check trùng slug (Trừ chính nó)
    const exist = await prisma.product.findUnique({ where: { slug } });
    if (exist && exist.id !== id)
      return { success: false, message: "Slug đã tồn tại!" };

    // Lấy dữ liệu form
    const variantsJson = formData.get("variants") as string;
    const variantsData = variantsJson ? JSON.parse(variantsJson) : [];
    const galleryJson = formData.get("gallery") as string;

    // Tự động xác định Type
    const type = variantsData.length > 0 ? "VARIABLE" : "SIMPLE";
    const status = formData.get("status") as "DRAFT" | "ACTIVE";
    const description = formData.get("description") as string;
    const shortDesc = formData.get("shortDesc") as string;
    const categoryId = formData.get("categoryId") as string;
    const brandId = formData.get("brandId") as string;
    const image = formData.get("image") as string;
    const selectedAttributes = formData.get("selectedAttributes") as string;

    const price = parseFloat(formData.get("price") as string) || 0;
    const salePrice = formData.get("salePrice")
      ? parseFloat(formData.get("salePrice") as string)
      : null;
    const stock = parseInt(formData.get("stock") as string) || 0;
    const sku = formData.get("sku") as string;

    // Dùng Transaction để đảm bảo tính toàn vẹn (Xóa variant cũ -> Update Product -> Tạo variant mới)
    await prisma.$transaction(async (tx: any) => {
      // 1. Xóa tất cả biến thể cũ của sản phẩm này
      await tx.productVariant.deleteMany({
        where: { productId: id },
      });

      // 2. Update thông tin sản phẩm
      await tx.product.update({
        where: { id },
        data: {
          name,
          slug,
          type,
          status,
          description,
          shortDesc,
          image,
          gallery: galleryJson,
          sku: type === "SIMPLE" ? sku : null,
          price: type === "SIMPLE" ? price : 0,
          salePrice: type === "SIMPLE" ? salePrice : null,
          stock: type === "SIMPLE" ? stock : 0,
          categoryId: categoryId || null,
          brandId: brandId || null,
          selectedAttributes: type === "VARIABLE" ? selectedAttributes : null,

          // 3. Tạo lại biến thể mới
          variants:
            type === "VARIABLE" && variantsData.length > 0
              ? {
                  create: variantsData.map((v: any) => ({
                    name: `${name} - ${Object.values(v.options).join(" - ")}`,
                    price: parseFloat(v.price) || price,
                    salePrice: v.salePrice ? parseFloat(v.salePrice) : null,
                    stock: parseInt(v.stock) || 0,
                    sku: v.sku,
                    options: JSON.stringify(v.options),
                    image: v.image || image,
                  })),
                }
              : undefined,
        },
      });
    });

    revalidatePath("/dashboard/products");
    return { success: true };
  } catch (error) {
    console.error("Update Product Error:", error);
    return { success: false, message: "Lỗi khi cập nhật sản phẩm" };
  }
}
