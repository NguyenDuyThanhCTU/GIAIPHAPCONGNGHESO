"use client";

import { updateCommentStatus, deleteComment } from "@/actions/comments";
import { CommentProps } from "@types";
import { format } from "date-fns";
import {
  CheckCircle,
  EyeOff,
  Trash2,
  MessageCircle,
  CornerDownRight,
  UserIcon,
} from "lucide-react";
import { useTransition } from "react";

export function CommentTable({ comments }: { comments: CommentProps[] }) {
  const [isPending, startTransition] = useTransition();

  const handleStatusChange = (id: string, newStatus: "APPROVED" | "HIDDEN") => {
    startTransition(async () => {
      await updateCommentStatus(id, newStatus);
    });
  };

  const handleDelete = (id: string) => {
    if (confirm("Xóa vĩnh viễn bình luận này?")) {
      startTransition(async () => {
        await deleteComment(id);
      });
    }
  };

  const renderStatus = (status: string) => {
    switch (status) {
      case "APPROVED":
        return (
          <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
            Hiển thị
          </span>
        );
      case "HIDDEN":
        return (
          <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">
            Đã ẩn
          </span>
        );
      default:
        return (
          <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">
            Chờ duyệt
          </span>
        );
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
            <tr>
              <th className="px-6 py-3">Sản phẩm</th>
              <th className="px-6 py-3">Người bình luận</th>
              <th className="px-6 py-3">Nội dung</th>
              <th className="px-6 py-3">Ngày gửi</th>
              <th className="px-6 py-3">Trạng thái</th>
              <th className="px-6 py-3 text-right">Hành động</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {comments.map((comment) => {
              const displayName =
                comment.user?.name || comment.guestName || "Ẩn danh";
              const displayEmail =
                comment.user?.email || comment.guestEmail || "Không có email";
              const avatar = comment.user?.avatar; // Đã sửa từ image -> avatar ở server action

              return (
                <tr key={comment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded border border-gray-200 bg-gray-100 overflow-hidden flex-shrink-0">
                        {comment.product?.image && (
                          <img
                            src={comment.product.image}
                            className="w-full h-full object-cover"
                            alt=""
                          />
                        )}
                      </div>
                      <div
                        className="max-w-[150px] truncate font-medium text-gray-900"
                        title={comment.product?.name}
                      >
                        {comment.product?.name}
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 overflow-hidden flex items-center justify-center">
                        {avatar ? (
                          <img
                            src={avatar}
                            className="w-full h-full object-cover"
                            alt=""
                          />
                        ) : (
                          <UserIcon className="w-4 h-4 text-gray-400" />
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900 flex items-center gap-1">
                          {displayName}
                          {!comment.user && (
                            <span className="text-[10px] bg-gray-100 text-gray-500 px-1 rounded border">
                              Khách
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-gray-500">
                          {displayEmail}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 max-w-sm">
                    {comment.parent && (
                      <div className="text-xs text-gray-500 mb-1 flex items-center gap-1 bg-gray-50 p-1 rounded w-fit">
                        <CornerDownRight className="w-3 h-3" />
                        Trả lời:{" "}
                        <strong>
                          {comment.parent.user?.name ||
                            comment.parent.guestName ||
                            "Ẩn danh"}
                        </strong>
                      </div>
                    )}
                    <p className="text-gray-700 line-clamp-3">
                      {comment.content}
                    </p>
                  </td>

                  <td className="px-6 py-4 text-gray-500 text-xs">
                    {format(new Date(comment.createdAt), "dd/MM/yyyy HH:mm")}
                  </td>
                  <td className="px-6 py-4">{renderStatus(comment.status)}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      {comment.status !== "APPROVED" && (
                        <button
                          onClick={() =>
                            handleStatusChange(comment.id, "APPROVED")
                          }
                          className="p-2 text-green-600 hover:bg-green-50 rounded"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </button>
                      )}
                      {comment.status !== "HIDDEN" && (
                        <button
                          onClick={() =>
                            handleStatusChange(comment.id, "HIDDEN")
                          }
                          className="p-2 text-gray-500 hover:bg-gray-100 rounded"
                        >
                          <EyeOff className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(comment.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {comments.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-12 text-center text-gray-500"
                >
                  <MessageCircle className="w-10 h-10 mx-auto text-gray-300 mb-2" />
                  <p>Chưa có bình luận nào.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
