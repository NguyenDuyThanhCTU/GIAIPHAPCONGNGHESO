"use server";

import { z } from "zod";
import prisma from "@/lib/prisma"; // Import Prisma Client
import { createSession, deleteSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { AuthStateProps, UserProps } from "@/types";
import { compare } from "bcryptjs"; // Hàm so sánh mật khẩu

// Schema validate đầu vào
const LoginFormSchema = z.object({
  username: z.string().min(2, { message: "Tên đăng nhập quá ngắn." }),
  password: z.string().min(3, { message: "Mật khẩu phải từ 3 ký tự." }),
});

export async function loginAction(formData: FormData): Promise<AuthStateProps> {
  // 1. Validate Form Data
  const validatedFields = LoginFormSchema.safeParse({
    username: formData.get("username"),
    password: formData.get("password"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { username, password } = validatedFields.data;

  try {
    // 2. Tìm User trong Database
    const user: UserProps = await prisma.user.findUnique({
      where: { username },
    });

    // Nếu không tìm thấy user
    if (!user) {
      return {
        message: "Tài khoản không tồn tại.",
      };
    }

    // 3. So sánh mật khẩu (Hash comparison)
    const passwordMatch = await compare(password, user.password);

    if (!passwordMatch) {
      return {
        message: "Mật khẩu không chính xác.",
      };
    }

    // 4. Kiểm tra quyền (Optional)
    // Ví dụ: Nếu role = USER thì không cho vào trang admin
    // if (user.role === 'USER') return { message: "Bạn không có quyền truy cập." };

    // 5. Chuẩn hóa dữ liệu User để lưu vào Session
    // (Chuyển đổi từ Prisma Model sang Type User của Session)
    const sessionUser: UserProps = {
      id: user.id,
      username: user.username,
      name: user.name || user.username,
      email: user.email,
      role: user.role as "ADMIN" | "EDITOR", // Ép kiểu Enum
      avatar: user.avatar || "",
      password: user.password,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
      // storageLimit: user.storageLimit,
    };

    // 6. Tạo Session
    await createSession(sessionUser);
  } catch (error) {
    console.error("Login Error:", error);
    return {
      message: "Lỗi kết nối cơ sở dữ liệu.",
    };
  }

  // 7. Redirect (Phải để ngoài khối try/catch)
  redirect("/dashboard");
}

export async function logoutAction() {
  await deleteSession();
  redirect("/login");
}
