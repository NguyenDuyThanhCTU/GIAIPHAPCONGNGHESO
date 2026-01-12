"use client";

import { updateReviewStatus, deleteReview } from "@/actions/reviews";
import { format } from "date-fns";
import { Star, CheckCircle, EyeOff, Trash2, MessageSquare } from "lucide-react";
import { useTransition } from "react";
import Link from "next/link";
import { ReviewProps } from "@types";
// import Image from "next/image"; // Dùng thẻ img cho đơn giản, bạn có thể đổi sang Image

interface ReviewTableProps {
  reviews: ReviewProps[];
  totalPages: number;
  currentPage: number;
}

export function ReviewTable({
  reviews,
  totalPages,
  currentPage,
}: ReviewTableProps) {
  const [isPending, startTransition] = useTransition();

  // Xử lý đổi trạng thái
  const handleStatusChange = (id: string, newStatus: "APPROVED" | "HIDDEN") => {
    startTransition(async () => {
      await updateReviewStatus(id, newStatus);
    });
  };

  // Xử lý xóa
  const handleDelete = (id: string) => {
    if (confirm("Xóa vĩnh viễn đánh giá này?")) {
      startTransition(async () => {
        await deleteReview(id);
      });
    }
  };

  // Render ngôi sao vàng
  const renderStars = (rating: number) => {
    return (
      <div className="flex text-yellow-400">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-3.5 h-3.5 ${
              i < rating ? "fill-current" : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };

  // Render trạng thái (Badge)
  const renderStatus = (status: string) => {
    switch (status) {
      case "APPROVED":
        return (
          <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
            Đã duyệt
          </span>
        );
      case "HIDDEN":
        return (
          <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">
            Đã ẩn
          </span>
        );
      case "PENDING":
        return (
          <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">
            Chờ duyệt
          </span>
        );
      default:
        return status;
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
            <tr>
              <th className="px-6 py-3">Sản phẩm</th>
              <th className="px-6 py-3">Khách hàng</th>
              <th className="px-6 py-3 w-32">Đánh giá</th>
              <th className="px-6 py-3 max-w-xs">Nội dung</th>
              <th className="px-6 py-3">Trạng thái</th>
              <th className="px-6 py-3 text-right">Hành động</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {reviews.map((review) => {
              const displayName =
                review.user?.name || review.guestName || "Ẩn danh";
              const avatar = review.user?.avatar;
              return (
                <tr key={review.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded border border-gray-200 overflow-hidden flex-shrink-0 bg-gray-100">
                        {review.product?.image && (
                          <img
                            src={review.product.image}
                            className="w-full h-full object-cover"
                            alt=""
                          />
                        )}
                      </div>
                      <div className="max-w-[150px]">
                        <div
                          className="font-medium text-gray-900 truncate"
                          title={review.product?.name}
                        >
                          {review.product?.name || "Sản phẩm đã xóa"}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* KHÁCH HÀNG */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
                        {/* Lưu ý: Dùng avatar hoặc image tùy DB của bạn */}
                        {(review.user?.avatar || review.user?.image) && (
                          <img
                            src={review.user?.avatar || review.user?.image}
                            className="w-full h-full object-cover"
                            alt=""
                          />
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">
                          {review.user?.name || "Ẩn danh"}
                        </div>
                        <div className="text-xs text-gray-500">
                          {review.user?.email}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* SAO */}
                  <td className="px-6 py-4">
                    {renderStars(review.rating)}
                    <div className="text-xs text-gray-400 mt-1">
                      {format(new Date(review.createdAt), "dd/MM/yyyy")}
                    </div>
                  </td>

                  {/* NỘI DUNG */}
                  <td className="px-6 py-4">
                    <p
                      className="text-gray-600 line-clamp-2"
                      title={review.comment}
                    >
                      {review.comment || (
                        <span className="italic text-gray-400">
                          Không có lời bình
                        </span>
                      )}
                    </p>
                  </td>

                  {/* TRẠNG THÁI */}
                  <td className="px-6 py-4">{renderStatus(review.status)}</td>

                  {/* HÀNH ĐỘNG */}
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      {review.status !== "APPROVED" && (
                        <button
                          onClick={() =>
                            handleStatusChange(review.id, "APPROVED")
                          }
                          className="p-2 text-green-600 hover:bg-green-50 rounded"
                          title="Duyệt hiển thị"
                          disabled={isPending}
                        >
                          <CheckCircle className="w-4 h-4" />
                        </button>
                      )}
                      {review.status !== "HIDDEN" && (
                        <button
                          onClick={() =>
                            handleStatusChange(review.id, "HIDDEN")
                          }
                          className="p-2 text-gray-500 hover:bg-gray-100 rounded"
                          title="Ẩn đánh giá"
                          disabled={isPending}
                        >
                          <EyeOff className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(review.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded"
                        title="Xóa vĩnh viễn"
                        disabled={isPending}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {reviews.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-12 text-center text-gray-500"
                >
                  <MessageSquare className="w-10 h-10 mx-auto text-gray-300 mb-2" />
                  <p>Chưa có đánh giá nào.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
