"use client";

import { deletePost } from "@/actions/posts";
import { PostProps } from "@types";
import { format } from "date-fns"; // Cần cài date-fns: npm install date-fns
import { Edit, Trash2, Eye, Plus, Search, FileText } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useTransition, useState } from "react";
// import Image from "next/image"; // Dùng nếu muốn tối ưu ảnh, ở đây dùng thẻ img cho đơn giản

interface PostTableProps {
  posts: PostProps[];
  totalPages: number;
  currentPage: number;
}

export function PostTable({ posts, totalPages, currentPage }: PostTableProps) {
  const router = useRouter();
  const searchParams: any = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("query") || "");

  // Xử lý tìm kiếm (Debounce đơn giản bằng cách gõ xong Enter)
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    params.set("page", "1");
    if (searchTerm) params.set("query", searchTerm);
    else params.delete("query");
    router.push(`/dashboard/posts?${params.toString()}`);
  };

  // Xử lý xóa
  const handleDelete = (id: string) => {
    if (confirm("Bạn có chắc chắn muốn xóa bài viết này không?")) {
      startTransition(async () => {
        const res = await deletePost(id);
        if (!res.success) alert(res.message);
      });
    }
  };

  // Helper render trạng thái
  const renderStatus = (status: string) => {
    switch (status) {
      case "PUBLISHED":
        return (
          <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
            Đã xuất bản
          </span>
        );
      case "DRAFT":
        return (
          <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">
            Bản nháp
          </span>
        );
      case "ARCHIVED":
        return (
          <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-700 rounded-full">
            Lưu trữ
          </span>
        );
      default:
        return status;
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
      {/* HEADER & TOOLBAR */}
      <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row justify-between gap-4 items-center">
        <form onSubmit={handleSearch} className="relative w-full sm:w-96">
          <input
            type="text"
            placeholder="Tìm kiếm bài viết..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
        </form>

        <Link
          href="/dashboard/posts/create"
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap"
        >
          <Plus className="w-4 h-4" /> Viết bài mới
        </Link>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 w-16">Ảnh</th>
              <th className="px-6 py-3">Tiêu đề</th>
              <th className="px-6 py-3">Chuyên mục</th>
              <th className="px-6 py-3">Tác giả</th>
              <th className="px-6 py-3">Trạng thái</th>
              <th className="px-6 py-3 text-right">Hành động</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {posts.map((post) => (
              <tr key={post.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-3">
                  <div className="w-12 h-12 rounded bg-gray-100 overflow-hidden border border-gray-200">
                    {post.thumbnail ? (
                      <img
                        src={post.thumbnail}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <FileText className="w-5 h-5" />
                      </div>
                    )}
                  </div>
                </td>
                <td className="px-6 py-3 max-w-xs">
                  <div
                    className="font-medium text-gray-900 truncate"
                    title={post.title}
                  >
                    {post.title}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {format(new Date(post.createdAt), "dd/MM/yyyy HH:mm")}
                  </div>
                </td>
                <td className="px-6 py-3 text-gray-600">
                  {post.category?.title || (
                    <span className="text-gray-400 italic">Chưa phân loại</span>
                  )}
                </td>
                <td className="px-6 py-3 text-gray-600">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gray-200 overflow-hidden">
                      {post.author?.avatar && (
                        <img
                          src={post.author.avatar}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <span className="truncate max-w-[100px]">
                      {post.author?.name || "ADMIN"}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-3">{renderStatus(post.status)}</td>
                <td className="px-6 py-3 text-right">
                  <div className="flex justify-end gap-2">
                    <Link
                      href={`/dashboard/posts/${post.id}`}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                      title="Sửa"
                    >
                      <Edit className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => handleDelete(post.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
                      title="Xóa"
                      disabled={isPending}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {posts.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-10 text-center text-gray-500 italic"
                >
                  Chưa có bài viết nào. Hãy tạo bài viết đầu tiên!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="p-4 border-t border-gray-200 flex justify-center gap-2">
          <button
            disabled={currentPage <= 1}
            onClick={() =>
              router.push(`/dashboard/posts?page=${currentPage - 1}`)
            }
            className="px-3 py-1 border rounded hover:bg-gray-50 disabled:opacity-50 text-sm"
          >
            Trước
          </button>
          <span className="px-3 py-1 text-sm font-medium">
            Trang {currentPage} / {totalPages}
          </span>
          <button
            disabled={currentPage >= totalPages}
            onClick={() =>
              router.push(`/dashboard/posts?page=${currentPage + 1}`)
            }
            className="px-3 py-1 border rounded hover:bg-gray-50 disabled:opacity-50 text-sm"
          >
            Sau
          </button>
        </div>
      )}
    </div>
  );
}
