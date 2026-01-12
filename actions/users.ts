"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { hash } from "bcryptjs";
import { z } from "zod";
import { getSession } from "@lib/session";
import path from "path";
import { unlink } from "fs/promises";

// Cập nhật Type để hứng thêm trường success
export type UserFormState = {
  errors?: {
    name?: string[];
    username?: string[];
    email?: string[];
    password?: string[];
    role?: string[];
  };
  message?: string | null;
  success?: boolean; // <--- Thêm cái này
};

const UserSchema = z.object({
  name: z.string().min(1, "Tên không được để trống"),
  username: z.string().min(3, "Username tối thiểu 3 ký tự"),
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(6, "Mật khẩu tối thiểu 6 ký tự"),
  role: z.enum(["ADMIN", "EDITOR"]),
});

export async function createUser(formData: FormData): Promise<UserFormState> {
  const data = Object.fromEntries(formData);

  const result = UserSchema.safeParse(data);
  if (!result.success) {
    return { errors: result.error.flatten().fieldErrors };
  }

  const { name, username, email, password, role } = result.data;

  try {
    const exist = await prisma.user.findFirst({
      where: { OR: [{ email }, { username }] },
    });

    if (exist) {
      return { message: "Username hoặc Email đã tồn tại." };
    }

    const hashedPassword = await hash(password, 10);

    await prisma.user.create({
      data: {
        name,
        username,
        email,
        password: hashedPassword,
        role: role as any,
        avatar: `https://ui-avatars.com/api/?name=${name}`,
      },
    });

    // Chỉ làm mới dữ liệu, KHÔNG redirect
    revalidatePath("/dashboard/users");

    // Trả về cờ thành công
    return { success: true, message: "Tạo tài khoản thành công!" };
  } catch (e) {
    console.error(e);
    return { message: "Lỗi hệ thống khi tạo user" };
  }
}

const UpdateUserSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Tên không được để trống"),
  username: z.string().min(3, "Username tối thiểu 3 ký tự"),
  email: z.string().email("Email không hợp lệ"),
  password: z.string().optional(), // Có thể bỏ trống
  role: z.enum(["ADMIN", "EDITOR"]),
});

export async function updateUser(formData: FormData): Promise<UserFormState> {
  // 1. Lấy thông tin người đang thực hiện hành động
  const currentUser = await getSession();
  if (!currentUser) return { message: "Vui lòng đăng nhập lại." };

  const data = Object.fromEntries(formData);
  const result = UpdateUserSchema.safeParse(data);
  if (!result.success) {
    return { errors: result.error.flatten().fieldErrors };
  }

  const { id, name, username, email, password, role } = result.data;

  // 2. CHECK QUYỀN:
  // Nếu không phải ADMIN và đang cố sửa ID của người khác -> Chặn
  if (currentUser.role !== "ADMIN" && currentUser.id !== id) {
    return { message: "Bạn không có quyền sửa thông tin người khác." };
  }

  // 3. CHECK QUYỀN ROLE:
  // Nếu không phải ADMIN mà cố tình đổi Role -> Chặn (User không được tự phong làm Admin)
  if (currentUser.role !== "ADMIN" && role !== currentUser.role) {
    return { message: "Bạn không có quyền thay đổi cấp bậc của mình." };
  }

  try {
    const exist = await prisma.user.findFirst({
      where: {
        AND: [{ NOT: { id: id } }, { OR: [{ email }, { username }] }],
      },
    });

    if (exist) {
      return { message: "Username hoặc Email đã được sử dụng." };
    }

    const updateData: any = { name, username, email, role: role as any };

    if (password && password.length >= 6) {
      updateData.password = await hash(password, 10);
    }

    await prisma.user.update({ where: { id }, data: updateData });

    revalidatePath("/dashboard/users");
    return { success: true, message: "Cập nhật thành công!" };
  } catch (e) {
    return { message: "Lỗi hệ thống khi cập nhật user" };
  }
}

// export async function deleteUser(id: string) {
//   const currentUser = await getSession();

//   // Chỉ ADMIN mới được xóa người khác
//   if (!currentUser || currentUser.role !== "ADMIN") {
//     return { message: "Bạn không có quyền xóa tài khoản." };
//   }

//   // Không cho phép tự xóa chính mình
//   if (currentUser.id === id) {
//     return { message: "Bạn không thể tự xóa tài khoản của mình." };
//   }

//   try {
//     await prisma.user.delete({ where: { id } });

//     revalidatePath("/dashboard/users");
//     return { success: true };
//   } catch (error) {
//     console.log(`Lỗi rồi: ${error}`);
//     return { message: "Không thể xóa user này" };
//   }
// }

async function deletePhysicalFile(fileUrl: string | null) {
  if (!fileUrl || !fileUrl.startsWith("/")) return;

  try {
    // Chuyển URL (/uploads/abc.jpg) thành đường dẫn tuyệt đối trên Server
    const filePath = path.join(process.cwd(), "public", fileUrl);
    await unlink(filePath);
    console.log(`Đã xóa file: ${filePath}`);
  } catch (error) {
    // Bỏ qua lỗi nếu file không tồn tại để không chặn quy trình
    console.warn(`File không tồn tại hoặc lỗi xóa: ${fileUrl}`);
  }
}

// 2. Hàm đếm dữ liệu liên quan (Để hiện cảnh báo ở Client)
export async function getUserRelatedCounts(userId: string) {
  try {
    const [mediaCount, orderCount, postCount] = await Promise.all([
      prisma.mediaFile.count({ where: { userId } }),
      prisma.order.count({ where: { userId } }),
      prisma.post.count({ where: { authorId: userId } }),
    ]);
    return { mediaCount, orderCount, postCount };
  } catch (error) {
    return { mediaCount: 0, orderCount: 0, postCount: 0 };
  }
}

// 3. Hàm Xóa User & Toàn bộ dữ liệu liên quan
export async function deleteUser(userId: string) {
  try {
    // BƯỚC 1: LẤY THÔNG TIN ĐỂ XÓA FILE VẬT LÝ
    // Lấy thông tin user (để xóa Avatar)
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { avatar: true },
    });

    // Lấy danh sách MediaFile của user
    const mediaFiles = await prisma.mediaFile.findMany({
      where: { userId },
      select: { url: true },
    });

    // BƯỚC 2: THỰC HIỆN XÓA FILE TRÊN Ổ CỨNG
    // Xóa Avatar
    if (user?.avatar) {
      await deletePhysicalFile(user.avatar);
    }

    // Xóa tất cả ảnh trong thư viện Media
    for (const file of mediaFiles) {
      await deletePhysicalFile(file.url);
    }

    // BƯỚC 3: XÓA SẠCH DỮ LIỆU TRONG DB (TRANSACTION)
    // Dùng transaction để đảm bảo xóa hết hoặc không xóa gì cả
    await prisma.$transaction(async (tx: any) => {
      // 1. Xóa Media Files
      await tx.mediaFile.deleteMany({ where: { userId } });

      // 2. Xóa Audit Logs (Lịch sử hoạt động)
      await tx.auditLog.deleteMany({ where: { userId } });

      // 3. Xóa Reviews (Đánh giá sản phẩm)
      await tx.review.deleteMany({ where: { userId } });

      // 4. Xóa Comments (Bình luận)
      // Lưu ý: Nếu comment có comment con (replies), bạn cần logic đệ quy hoặc xóa cha thì con mất (Cascade trong schema)
      // Ở đây ta xóa trực tiếp các comment do user này tạo
      await tx.comment.deleteMany({ where: { userId } });

      // 5. Xóa Posts (Bài viết)
      // Cần xóa các quan hệ N-N của Post nếu Schema không để Cascade (VD: Tags)
      // Nhưng Prisma thường tự xử lý nếu định nghĩa đúng. Ở đây ta xóa Post.
      await tx.post.deleteMany({ where: { authorId: userId } });

      // 6. Xóa Orders (Đơn hàng) - CỰC KỲ CẨN TRỌNG
      // Việc này sẽ xóa cả OrderItem (nếu schema để onDelete: Cascade)
      // Doanh thu từ các đơn này sẽ biến mất khỏi báo cáo.
      await tx.order.deleteMany({ where: { userId } });

      // 7. Xóa Contact Submissions (Nếu có liên kết)
      // await tx.contactSubmission.deleteMany({ where: { userId } });

      // 8. CUỐI CÙNG: Xóa User
      await tx.user.delete({ where: { id: userId } });
    });

    revalidatePath("/dashboard/users");
    return {
      success: true,
      message: "Đã xóa vĩnh viễn User và toàn bộ dữ liệu liên quan.",
    };
  } catch (error) {
    console.error("Delete User Error:", error);
    return {
      success: false,
      message: "Lỗi hệ thống: Không thể xóa người dùng.",
    };
  }
}
