"use client";

import { updateShipmentInfo } from "@/actions/shipments";
import { useState, useTransition } from "react";
import {
  Truck,
  MapPin,
  Search,
  Edit,
  ExternalLink,
  PackageCheck,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { OrderProps } from "@types";

interface ShipmentTableProps {
  orders: OrderProps[];
  totalPages: number;
  currentPage: number;
}

export function ShipmentTable({
  orders,
  totalPages,
  currentPage,
}: ShipmentTableProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("query") || "");

  // State cho Modal cập nhật nhanh
  const [editingOrder, setEditingOrder] = useState<any | null>(null);
  const [isPending, startTransition] = useTransition();

  // Handle Search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`?query=${searchTerm}`);
  };

  // Submit Modal
  const handleUpdateSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.append("id", editingOrder.id);

    // Nếu đơn đang là PROCESSING, tự động đánh dấu là SHIPPING khi cập nhật
    if (editingOrder.status === "PROCESSING") {
      formData.append("autoStatus", "true");
    }

    startTransition(async () => {
      const res = await updateShipmentInfo(formData);
      if (res.success) {
        setEditingOrder(null);
        router.refresh();
      } else {
        alert(res.message);
      }
    });
  };

  // Helper tạo link tra cứu vận đơn
  const getTrackingLink = (carrier: string | null, code: string | null) => {
    if (!code) return "#";
    if (carrier === "GHTK") return `https://i.ghtk.vn/${code}`;
    if (carrier === "GHN")
      return `https://ghn.vn/blogs/trang-thai-don-hang?order_code=${code}`;
    if (carrier === "VIETTEL")
      return `https://viettelpost.com.vn/tra-cuu-hanh-trinh-don/list?code=${code}`;
    return "#";
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm relative">
      {/* TOOLBAR */}
      <div className="p-4 border-b border-gray-100 flex justify-between items-center gap-4">
        <form onSubmit={handleSearch} className="relative w-full max-w-md">
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm mã đơn, SĐT, mã vận đơn..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
        </form>
        <div className="flex gap-2">
          <Link
            href="?status=PROCESSING"
            className="px-3 py-1.5 text-xs font-medium bg-yellow-50 text-yellow-700 rounded-md border border-yellow-200"
          >
            Cần giao hàng
          </Link>
          <Link
            href="?status=SHIPPING"
            className="px-3 py-1.5 text-xs font-medium bg-purple-50 text-purple-700 rounded-md border border-purple-200"
          >
            Đang giao
          </Link>
        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
            <tr>
              <th className="px-6 py-3">Đơn hàng</th>
              <th className="px-6 py-3">Địa chỉ giao hàng</th>
              <th className="px-6 py-3">Vận chuyển</th>
              <th className="px-6 py-3">COD</th>
              <th className="px-6 py-3 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="font-bold text-indigo-600">#{order.code}</div>
                  <div className="text-gray-900 font-medium">
                    {order.customerName}
                  </div>
                  <div className="text-xs text-gray-500">
                    {order.customerPhone}
                  </div>
                </td>
                <td className="px-6 py-4 max-w-xs">
                  <div className="flex gap-2 text-gray-600">
                    <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5 text-gray-400" />
                    <span className="line-clamp-2">
                      {order.shippingAddress}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  {order.carrier ? (
                    <div>
                      <div className="font-bold text-gray-800">
                        {order.carrier}
                      </div>
                      <a
                        href={getTrackingLink(
                          order.carrier,
                          order.trackingCode
                        )}
                        target="_blank"
                        className="text-blue-600 text-xs hover:underline flex items-center gap-1"
                      >
                        {order.trackingCode}{" "}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  ) : (
                    <span className="text-gray-400 italic">
                      Chưa tạo vận đơn
                    </span>
                  )}
                  <div className="mt-1">
                    {order.status === "PROCESSING" && (
                      <span className="text-[10px] bg-yellow-100 text-yellow-800 px-1.5 py-0.5 rounded">
                        Chờ lấy hàng
                      </span>
                    )}
                    {order.status === "SHIPPING" && (
                      <span className="text-[10px] bg-purple-100 text-purple-800 px-1.5 py-0.5 rounded">
                        Đang giao
                      </span>
                    )}
                    {order.status === "DELIVERED" && (
                      <span className="text-[10px] bg-green-100 text-green-800 px-1.5 py-0.5 rounded">
                        Đã giao
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">
                  {order.paymentMethod === "COD" ? (
                    <span className="font-medium text-gray-900">
                      {order.totalAmount.toLocaleString()}đ
                    </span>
                  ) : (
                    <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded border border-green-100">
                      Đã TT trước
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => setEditingOrder(order)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-white border border-gray-300 rounded text-xs font-medium text-gray-700 hover:bg-gray-50"
                  >
                    <Truck className="w-3.5 h-3.5" />
                    {order.trackingCode ? "Sửa vận đơn" : "Giao hàng"}
                  </button>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-10 text-center text-gray-400"
                >
                  Không có vận đơn nào phù hợp.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL CẬP NHẬT NHANH */}
      {editingOrder && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md animate-in fade-in zoom-in duration-200">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-semibold text-gray-900">
                Cập nhật vận chuyển #{editingOrder.code}
              </h3>
              <button onClick={() => setEditingOrder(null)}>
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <form onSubmit={handleUpdateSubmit} className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Đơn vị vận chuyển
                </label>
                <select
                  name="carrier"
                  defaultValue={editingOrder.carrier || "GHTK"}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                >
                  <option value="GHTK">Giao Hàng Tiết Kiệm</option>
                  <option value="GHN">Giao Hàng Nhanh</option>
                  <option value="VIETTEL">Viettel Post</option>
                  <option value="J&T">J&T Express</option>
                  <option value="OTHER">Khác</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mã vận đơn
                </label>
                <input
                  name="trackingCode"
                  defaultValue={editingOrder.trackingCode || ""}
                  placeholder="VD: S123456789"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md font-mono uppercase"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Nhập mã vận đơn để kích hoạt trạng thái "Đang giao hàng".
                </p>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingOrder(null)}
                  className="px-4 py-2 bg-gray-100 rounded text-sm hover:bg-gray-200"
                >
                  Hủy
                </button>
                <button
                  disabled={isPending}
                  className="px-4 py-2 bg-indigo-600 text-white rounded text-sm hover:bg-indigo-700 font-medium"
                >
                  {isPending ? "Đang lưu..." : "Xác nhận & Giao hàng"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PAGINATION */}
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
