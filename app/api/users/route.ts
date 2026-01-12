//API Quản lý User (Cần Hash Password)
import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { sendError, sendSuccess } from "@/lib/api-response";
import { getSession } from "@/lib/session";
import { hash } from "bcryptjs"; // Import hàm hash

export async function GET(req: NextRequest) {
  try {
    const user = await getSession();
    if (user?.role !== "ADMIN") return sendError("Forbidden", 403);

    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        avatar: true,
        createdAt: true,
      },
      // Không select password
    });
    return sendSuccess(users);
  } catch (error) {
    return sendError("Error", 500);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (session?.role !== "ADMIN") return sendError("Forbidden", 403);

    const body = await req.json();
    const { username, password, email, name, role } = body;

    // Hash password trước khi lưu
    const hashedPassword = await hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        username,
        email,
        password: hashedPassword,
        name,
        role: role || "EDITOR",
        avatar: `https://ui-avatars.com/api/?name=${name}`,
      },
    });

    // Remove password from response
    const { password: _, ...userWithoutPass } = newUser;

    return sendSuccess(userWithoutPass, "User created", 201);
  } catch (error) {
    return sendError("Failed to create user", 500, error);
  }
}
