import { NextRequest } from "next/server";
import { sendError, sendSuccess } from "@/lib/api-response";
import path from "path";
import fs from "fs";
import { writeFile } from "fs/promises";
import { getSession } from "@/lib/session";

// Chặn người lạ upload
const UPLOAD_DIR = process.env.UPLOAD_DIR || "./public/upload"; // Config trong .env trỏ ra folder thật

export async function POST(req: NextRequest) {
  try {
    // 1. Check quyền
    const user = await getSession();
    if (!user) return sendError("Unauthorized", 401);

    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return sendError("No file uploaded", 400);
    }

    // 2. Validate loại file (chỉ cho ảnh)
    const validTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!validTypes.includes(file.type)) {
      return sendError("Invalid file type. Only images allowed.", 400);
    }

    // 3. Xử lý tên file (Thêm timestamp để tránh trùng)
    const buffer: any = Buffer.from(await file.arrayBuffer());
    // Xóa ký tự lạ, thay khoảng trắng bằng gạch dưới
    const sanitizedName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
    const filename = `${Date.now()}-${sanitizedName}`;

    // 4. Tạo thư mục nếu chưa có
    if (!fs.existsSync(UPLOAD_DIR)) {
      fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    }

    // 5. Ghi file
    await writeFile(path.join(UPLOAD_DIR, filename), buffer);

    // 6. Trả về URL (Logic Proxy của CyberPanel sẽ lo phần hiển thị)
    // URL này sẽ được lưu vào DB
    const fileUrl = `/upload/${filename}`;

    return sendSuccess({ url: fileUrl }, "Upload successfully");
  } catch (error) {
    console.error("Upload error:", error);
    return sendError("Failed to upload file", 500, error);
  }
}
