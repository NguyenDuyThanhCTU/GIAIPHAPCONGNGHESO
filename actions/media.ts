"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import path from "path";
import { writeFile, unlink, mkdir } from "fs/promises";
import fs from "fs";
import { MAX_STORAGE_LIMIT } from "@/lib/constants"; // Import hằng số

const UPLOAD_DIR = process.env.UPLOAD_DIR || "./public/upload";

// 1. Lấy danh sách Media (CHẾ ĐỘ GLOBAL)
export async function getMediaLibrary(
  page = 1,
  limit = 20,
  type = "all",
  search = ""
) {
  // --- A. Tính dung lượng TOÀN HỆ THỐNG ---
  const usageAgg = await prisma.mediaFile.aggregate({
    _sum: { size: true },
    // Không còn where: { userId } nữa -> Tính tất cả
  });
  const usage = Number(usageAgg._sum.size || 0);

  // --- B. Điều kiện lọc ---
  const where: any = {
    // Không còn userId -> Admin thấy hết file của mọi người
    filename: { contains: search },
  };

  if (type === "image") where.mimeType = { startsWith: "image/" };
  if (type === "video") where.mimeType = { startsWith: "video/" };

  // --- C. Query dữ liệu ---
  const [files, total] = await Promise.all([
    prisma.mediaFile.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { name: true, email: true } }, // Kèm thông tin người up
      },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.mediaFile.count({ where }),
  ]);

  return {
    files,
    usage,
    limit: MAX_STORAGE_LIMIT, // Dùng hằng số cấu hình
    total,
  };
}

// 2. Upload File (Kiểm tra hạn mức Global)
export async function uploadFile(formData: FormData) {
  const file = formData.get("file") as File;
  const userId = formData.get("userId") as string; // Lấy ID người up từ form (nếu có)

  if (!file) return { success: false, message: "No file provided" };

  try {
    // Check dung lượng toàn hệ thống
    const { usage } = await getMediaLibrary(1, 1, "all", "");

    if (usage + file.size > MAX_STORAGE_LIMIT) {
      return { success: false, message: "Hệ thống đã hết dung lượng lưu trữ!" };
    }

    const buffer: any = Buffer.from(await file.arrayBuffer());
    // Làm sạch tên file
    const sanitizedName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
    const filename = `${Date.now()}-${sanitizedName}`;

    // Tạo thư mục nếu chưa có
    if (!fs.existsSync(UPLOAD_DIR)) {
      await mkdir(UPLOAD_DIR, { recursive: true });
    }

    // Ghi file
    await writeFile(path.join(UPLOAD_DIR, filename), buffer);

    // Lưu DB
    const newFile = await prisma.mediaFile.create({
      data: {
        filename: filename,
        url: `/upload/${filename}`,
        mimeType: file.type,
        size: file.size,
        userId: userId || null, // Vẫn lưu người up để audit, nhưng không bắt buộc
      },
    });

    revalidatePath("/dashboard/media");
    return { success: true, data: newFile };
  } catch (error) {
    console.error("Upload error:", error);
    return { success: false, message: "Lỗi khi upload file" };
  }
}

// 3. Xóa File (Cho phép xóa bất kỳ file nào - Global)
export async function deleteFile(fileId: string) {
  try {
    const file = await prisma.mediaFile.findUnique({ where: { id: fileId } });
    if (!file) return { success: false, message: "File not found" };

    // Xóa file vật lý
    const filePath = path.join(UPLOAD_DIR, file.filename);
    if (fs.existsSync(filePath)) {
      await unlink(filePath);
    }

    // Xóa trong DB
    await prisma.mediaFile.delete({ where: { id: fileId } });

    revalidatePath("/dashboard/media");
    return { success: true };
  } catch (error) {
    return { success: false, message: "Lỗi khi xóa file" };
  }
}
