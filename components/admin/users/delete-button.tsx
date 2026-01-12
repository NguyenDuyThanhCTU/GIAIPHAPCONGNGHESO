"use client";

import { deleteUser, getUserRelatedCounts } from "@actions/users";
import { Trash2 } from "lucide-react";
import { useTransition } from "react";

export function DeleteUserButton({ userId }: { userId: string }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = async () => {
    // 1. Lấy thống kê dữ liệu liên quan
    const counts = await getUserRelatedCounts(userId);

    // 2. Tạo thông báo cảnh báo chi tiết
    let confirmMessage = `Bạn có chắc chắn muốn xóa người dùng này?\n\n`;
    confirmMessage += `⚠️⚠️⚠️ CẢNH BÁO ⚠️⚠️⚠️\n`;
    confirmMessage += `Hành động này sẽ XÓA VĨNH VIỄN:\n`;

    if (counts.mediaCount > 0)
      confirmMessage += `- ${counts.mediaCount} tập tin hình ảnh/video (Xóa khỏi ổ cứng)\n`;
    if (counts.postCount > 0)
      confirmMessage += `- ${counts.postCount} bài viết blog/tin tức\n`;
    if (counts.orderCount > 0)
      confirmMessage += `- ${counts.orderCount} đơn hàng đã đặt (Ảnh hưởng đến báo cáo doanh thu)\n`;

    confirmMessage += `- Toàn bộ bình luận, đánh giá và lịch sử hoạt động.\n\n`;
    confirmMessage += `Dữ liệu KHÔNG THỂ khôi phục. Bạn vẫn muốn xóa?`;

    // 3. Xác nhận và Xóa
    if (confirm(confirmMessage)) {
      startTransition(async () => {
        const res = await deleteUser(userId);
        if (res.success) {
          alert(res.message);
        } else {
          alert(res.message);
        }
      });
    }

    // if (confirm("Bạn có chắc chắn muốn xóa tài khoản này không?")) {
    //   startTransition(async () => {
    //     await deleteUser(userId);
    //   });
    // }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="text-red-600 hover:text-red-900 disabled:opacity-50"
    >
      <Trash2 className="w-4 h-4" />
    </button>
  );
}
