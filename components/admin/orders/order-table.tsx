"use client";

import { OrderProps } from "@types";
import { format } from "date-fns";
import { Eye, FileText, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

interface OrderTableProps {
  orders: OrderProps[];
  totalPages: number;
  currentPage: number;
}

export function OrderTable({
  orders,
  totalPages,
  currentPage,
}: OrderTableProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Mapping trạng thái sang màu sắc & Tiếng Việt
  const statusMap: Record<string, { label: string; color: string }> = {
    PENDING: { label: "Chờ xác nhận", color: "bg-yellow-100 text-yellow-800" },
    PROCESSING: { label: "Đang xử lý", color: "bg-blue-100 text-blue-800" },
    SHIPPING: { label: "Đang giao", color: "bg-purple-100 text-purple-800" },
    DELIVERED: { label: "Đã giao", color: "bg-green-100 text-green-800" },
    CANCELLED: { label: "Đã hủy", color: "bg-gray-100 text-gray-600" },
    RETURNED: { label: "Trả hàng", color: "bg-red-100 text-red-800" },
  };

  const paymentMap: Record<string, { label: string; color: string }> = {
    PENDING: { label: "Chưa TT", color: "text-gray-500" },
    PAID: { label: "Đã TT", color: "text-green-600 font-bold" },
    FAILED: { label: "Lỗi", color: "text-red-600" },
    REFUNDED: { label: "Hoàn tiền", color: "text-orange-600" },
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
            <tr>
              <th className="px-6 py-3">Mã đơn</th>
              <th className="px-6 py-3">Khách hàng</th>
              <th className="px-6 py-3">Sản phẩm</th>
              <th className="px-6 py-3">Tổng tiền</th>
              <th className="px-6 py-3">Trạng thái</th>
              <th className="px-6 py-3">Thanh toán</th>
              <th className="px-6 py-3 text-right">Chi tiết</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map((order) => {
              const st = statusMap[order.status] || {
                label: order.status,
                color: "bg-gray-100",
              };
              const pay = paymentMap[order.paymentStatus] || {
                label: order.paymentStatus,
                color: "",
              };

              return (
                <tr
                  key={order.id}
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={() => router.push(`/dashboard/orders/${order.id}`)}
                >
                  <td className="px-6 py-4 font-mono font-medium text-indigo-600">
                    #{order.code}
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">
                      {order.customerName}
                    </div>
                    <div className="text-xs text-gray-500">
                      {format(new Date(order.createdAt), "HH:mm dd/MM/yyyy")}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4 text-gray-400" />
                      <span className="truncate max-w-[200px]">
                        {order.items[0]?.productName || "Sản phẩm"}
                      </span>
                    </div>
                    {order._count.items > 1 && (
                      <div className="text-xs text-gray-500 pl-6">
                        + {order._count.items - 1} sản phẩm khác
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">
                    {new Intl.NumberFormat("vi-VN", {
                      style: "currency",
                      currency: "VND",
                    }).format(order.finalAmount)}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${st.color}`}
                    >
                      {st.label}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs ${pay.color}`}>{pay.label}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      href={`/dashboard/orders/${order.id}`}
                      className="inline-block p-2 text-gray-500 hover:bg-gray-100 rounded-full"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                  </td>
                </tr>
              );
            })}
            {orders.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-6 py-12 text-center text-gray-500"
                >
                  <FileText className="w-10 h-10 mx-auto text-gray-300 mb-2" />
                  <p>Chưa có đơn hàng nào.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION (Giản lược để code gọn, bạn có thể copy từ các module trước) */}
      {totalPages > 1 && (
        <div className="p-4 border-t border-gray-200 flex justify-center gap-2">
          <button
            disabled={currentPage <= 1}
            onClick={() => router.push(`?page=${currentPage - 1}`)}
            className="px-3 py-1 border rounded disabled:opacity-50 text-sm"
          >
            Trước
          </button>
          <span className="px-3 py-1 text-sm font-medium">
            Trang {currentPage}/{totalPages}
          </span>
          <button
            disabled={currentPage >= totalPages}
            onClick={() => router.push(`?page=${currentPage + 1}`)}
            className="px-3 py-1 border rounded disabled:opacity-50 text-sm"
          >
            Sau
          </button>
        </div>
      )}
    </div>
  );
}
