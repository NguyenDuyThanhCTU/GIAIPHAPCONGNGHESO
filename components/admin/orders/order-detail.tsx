"use client";

import { updateOrder } from "@/actions/orders";
import { format } from "date-fns";
import {
  Printer,
  ArrowLeft,
  Truck,
  CreditCard,
  User,
  MapPin,
  Package,
  Calendar,
  Phone,
  Save,
} from "lucide-react";
import Link from "next/link";
import { useTransition } from "react";

interface OrderDetailProps {
  order: any;
}

export function OrderDetail({ order }: OrderDetailProps) {
  const [isPending, startTransition] = useTransition();

  const handleUpdate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.append("id", order.id);

    startTransition(async () => {
      const res = await updateOrder(formData);
      if (res.success) {
        alert("Cập nhật thành công!");
      } else {
        alert(res.message);
      }
    });
  };

  const handlePrint = () => {
    window.print();
  };

  // Helper render badge màu sắc
  const getStatusColor = (s: string) => {
    switch (s) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-800";
      case "PROCESSING":
        return "bg-blue-100 text-blue-800";
      case "SHIPPING":
        return "bg-purple-100 text-purple-800";
      case "DELIVERED":
        return "bg-green-100 text-green-800";
      case "CANCELLED":
        return "bg-gray-100 text-gray-600";
      case "RETURNED":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100";
    }
  };

  return (
    <div className="pb-20">
      {/* HEADER ACTION */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 print:hidden">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/orders"
            className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 text-gray-600"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              Đơn hàng #{order.code}
              <span
                className={`text-xs px-2 py-1 rounded-full ${getStatusColor(
                  order.status
                )}`}
              >
                {order.status}
              </span>
            </h1>
            <p className="text-sm text-gray-500">
              Đặt lúc: {format(new Date(order.createdAt), "HH:mm dd/MM/yyyy")}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50 text-gray-700 shadow-sm"
          >
            <Printer className="w-4 h-4" /> In hóa đơn
          </button>
        </div>
      </div>

      <form
        onSubmit={handleUpdate}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* CỘT TRÁI (2/3): DANH SÁCH & TRẠNG THÁI */}
        <div className="lg:col-span-2 space-y-6">
          {/* 1. XỬ LÝ ĐƠN HÀNG (Chỉ hiện khi chưa in) */}
          <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm print:hidden">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Truck className="w-5 h-5 text-indigo-600" /> Cập nhật xử lý
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Trạng thái đơn hàng
                </label>
                <select
                  name="status"
                  defaultValue={order.status}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white"
                >
                  <option value="PENDING">Chờ xác nhận</option>
                  <option value="PROCESSING">Đang xử lý / Đóng gói</option>
                  <option value="SHIPPING">Đang giao hàng</option>
                  <option value="DELIVERED">Đã giao thành công</option>
                  <option value="CANCELLED">Đã hủy (Boom hàng)</option>
                  <option value="RETURNED">Trả hàng / Hoàn tiền</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Thanh toán
                </label>
                <select
                  name="paymentStatus"
                  defaultValue={order.paymentStatus}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white"
                >
                  <option value="PENDING">Chưa thanh toán</option>
                  <option value="PAID">Đã thanh toán</option>
                  <option value="REFUNDED">Đã hoàn tiền</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mã vận đơn (Tracking Code)
                </label>
                <input
                  name="trackingCode"
                  defaultValue={order.trackingCode || ""}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Nhập mã vận đơn của GHTK, GHN..."
                />
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <button
                disabled={isPending}
                className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 font-medium disabled:opacity-50 flex items-center gap-2"
              >
                {isPending ? (
                  "Đang lưu..."
                ) : (
                  <>
                    <Save className="w-4 h-4" /> Cập nhật đơn hàng
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 2. DANH SÁCH SẢN PHẨM */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                <Package className="w-5 h-5 text-gray-500" /> Sản phẩm (
                {order.items.length})
              </h3>
            </div>
            <table className="w-full text-sm text-left">
              <thead className="bg-white text-gray-600 font-medium border-b border-gray-100">
                <tr>
                  <th className="px-6 py-3">Sản phẩm</th>
                  <th className="px-6 py-3 text-center">SL</th>
                  <th className="px-6 py-3 text-right">Đơn giá</th>
                  <th className="px-6 py-3 text-right">Tổng</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {order.items.map((item: any) => (
                  <tr key={item.id}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded border border-gray-200 bg-gray-50 overflow-hidden flex-shrink-0">
                          {/* Ưu tiên ảnh biến thể, nếu không có lấy ảnh gốc */}
                          {(item.variant?.image || item.product?.image) && (
                            <img
                              src={item.variant?.image || item.product?.image}
                              className="w-full h-full object-cover"
                              alt=""
                            />
                          )}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">
                            {item.productName}
                          </div>
                          <div className="text-xs text-gray-500">
                            SKU:{" "}
                            {item.variant?.sku || item.product?.sku || "N/A"}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">{item.quantity}</td>
                    <td className="px-6 py-4 text-right">
                      {item.price.toLocaleString()}đ
                    </td>
                    <td className="px-6 py-4 text-right font-medium">
                      {(item.price * item.quantity).toLocaleString()}đ
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-gray-50">
                <tr>
                  <td
                    colSpan={3}
                    className="px-6 py-3 text-right text-gray-600"
                  >
                    Tổng tiền hàng:
                  </td>
                  <td className="px-6 py-3 text-right font-medium">
                    {order.totalAmount.toLocaleString()}đ
                  </td>
                </tr>
                <tr>
                  <td
                    colSpan={3}
                    className="px-6 py-3 text-right text-gray-600"
                  >
                    Phí vận chuyển:
                  </td>
                  <td className="px-6 py-3 text-right font-medium">
                    {order.shippingFee.toLocaleString()}đ
                  </td>
                </tr>
                <tr>
                  <td
                    colSpan={3}
                    className="px-6 py-3 text-right text-gray-600"
                  >
                    Giảm giá:
                  </td>
                  <td className="px-6 py-3 text-right text-red-600 font-medium">
                    -{order.discountAmount.toLocaleString()}đ
                  </td>
                </tr>
                <tr className="border-t border-gray-200 bg-white">
                  <td
                    colSpan={3}
                    className="px-6 py-4 text-right font-bold text-gray-900 text-lg"
                  >
                    Khách phải trả:
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-indigo-600 text-lg">
                    {order.finalAmount.toLocaleString()}đ
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* CỘT PHẢI (1/3): THÔNG TIN KHÁCH */}
        <div className="lg:col-span-1 space-y-6">
          {/* THÔNG TIN KHÁCH HÀNG */}
          <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2 border-b border-gray-100 pb-2">
              <User className="w-4 h-4" /> Khách hàng
            </h3>
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-gray-500 block text-xs">Họ tên</span>
                <span className="font-medium">{order.customerName}</span>
              </div>
              <div>
                <span className="text-gray-500 block text-xs">
                  Số điện thoại
                </span>
                <div className="flex items-center gap-2">
                  <Phone className="w-3 h-3 text-gray-400" />
                  <a
                    href={`tel:${order.customerPhone}`}
                    className="text-blue-600 hover:underline"
                  >
                    {order.customerPhone}
                  </a>
                </div>
              </div>
              <div>
                <span className="text-gray-500 block text-xs">Email</span>
                <span>{order.customerEmail || "Không có"}</span>
              </div>
            </div>
          </div>

          {/* GIAO HÀNG */}
          <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2 border-b border-gray-100 pb-2">
              <MapPin className="w-4 h-4" /> Giao hàng
            </h3>
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-gray-500 block text-xs">
                  Địa chỉ nhận
                </span>
                <p className="text-gray-900">{order.shippingAddress}</p>
              </div>
              <div>
                <span className="text-gray-500 block text-xs">
                  Ghi chú từ khách
                </span>
                <p className="text-gray-700 italic bg-gray-50 p-2 rounded border border-gray-100">
                  "{order.note || "Không có ghi chú"}"
                </p>
              </div>
            </div>
          </div>

          {/* THANH TOÁN */}
          <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2 border-b border-gray-100 pb-2">
              <CreditCard className="w-4 h-4" /> Thanh toán
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Phương thức</span>
                <span className="font-medium uppercase">
                  {order.paymentMethod}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Trạng thái</span>
                <span
                  className={`px-2 py-0.5 rounded text-xs font-medium ${
                    order.paymentStatus === "PAID"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {order.paymentStatus}
                </span>
              </div>
            </div>
          </div>

          {/* META DATA (Ẩn khi in) */}
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-xs text-gray-500 space-y-1 print:hidden">
            <div className="flex items-center gap-2">
              <Calendar className="w-3 h-3" /> Tạo:{" "}
              {format(new Date(order.createdAt), "HH:mm dd/MM/yyyy")}
            </div>
            <div className="flex items-center gap-2">
              <Save className="w-3 h-3" /> Cập nhật:{" "}
              {format(new Date(order.updatedAt), "HH:mm dd/MM/yyyy")}
            </div>
          </div>
        </div>
      </form>

      {/* CSS CHO IN HÓA ĐƠN */}
      <style jsx global>{`
        @media print {
          @page {
            margin: 20px;
          }
          body {
            visibility: hidden;
          }
          .pb-20 {
            visibility: visible;
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            padding-bottom: 0;
          }
          .print\\:hidden {
            display: none !important;
          }
          input,
          select,
          textarea {
            border: none !important;
            appearance: none !important;
            background: transparent !important;
            padding: 0 !important;
            font-weight: bold;
          }
        }
      `}</style>
    </div>
  );
}
