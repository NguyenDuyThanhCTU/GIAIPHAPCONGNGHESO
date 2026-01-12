import prisma from "@/lib/prisma";
import { UserManager } from "@/components/admin/users/user-manager";
import { getSession } from "@/lib/session"; // Import session

export const metadata = { title: "Quản lý tài khoản" };

export default async function UsersPage() {
  // 1. Lấy user hiện tại
  const currentUser = await getSession();

  // 2. Fetch danh sách
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      username: true,
      name: true,
      email: true,
      role: true,
      avatar: true,
      createdAt: true,
    },
  });

  // 3. Truyền cả list users và currentUser xuống client
  return <UserManager initialUsers={users} currentUser={currentUser} />;
}
