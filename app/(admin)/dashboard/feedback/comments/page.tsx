import { getComments } from "@/actions/comments";
import { CommentTable } from "@/components/admin/feedback/comment-table";
import { MessageCircle } from "lucide-react";
import Link from "next/link";

export const metadata = { title: "Quản lý Bình luận" };

type Props = {
  searchParams: { page?: string; status?: string };
};

export default async function CommentsPage({ searchParams }: Props) {
  const page = Number(searchParams.page) || 1;
  const status = searchParams.status || "ALL";

  const { comments, totalPages } = await getComments({ page, status });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
            <MessageCircle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">
              Bình luận & Hỏi đáp
            </h2>
            <p className="text-sm text-gray-500">
              Quản lý các câu hỏi và thảo luận về sản phẩm.
            </p>
          </div>
        </div>

        {/* Filter Status */}
        <div className="flex gap-1 bg-white p-1 rounded-lg border border-gray-200 shadow-sm">
          <Link
            href="/dashboard/feedback/comments?status=ALL"
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
              status === "ALL"
                ? "bg-indigo-50 text-indigo-700"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            Tất cả
          </Link>
          <Link
            href="/dashboard/feedback/comments?status=PENDING"
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
              status === "PENDING"
                ? "bg-indigo-50 text-indigo-700"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            Chờ duyệt
          </Link>
          <Link
            href="/dashboard/feedback/comments?status=APPROVED"
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
              status === "APPROVED"
                ? "bg-indigo-50 text-indigo-700"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            Hiển thị
          </Link>
        </div>
      </div>

      <CommentTable comments={comments} />

      {/* Pagination (Tái sử dụng logic cũ nếu cần, ở đây để đơn giản mình chỉ render table) */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-4">
          <Link
            href={`/dashboard/feedback/comments?page=${
              page - 1
            }&status=${status}`}
            className={`px-3 py-1 border rounded mr-2 ${
              page <= 1 ? "pointer-events-none opacity-50" : ""
            }`}
          >
            Trước
          </Link>
          <span className="px-3 py-1 text-sm font-medium">
            Trang {page} / {totalPages}
          </span>
          <Link
            href={`/dashboard/feedback/comments?page=${
              page + 1
            }&status=${status}`}
            className={`px-3 py-1 border rounded ml-2 ${
              page >= totalPages ? "pointer-events-none opacity-50" : ""
            }`}
          >
            Sau
          </Link>
        </div>
      )}
    </div>
  );
}
