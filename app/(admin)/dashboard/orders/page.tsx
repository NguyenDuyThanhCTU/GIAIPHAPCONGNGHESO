import { getOrders } from "@/actions/orders";
import { OrderTable } from "@/components/admin/orders/order-table";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";

export const metadata = { title: "Quản lý Đơn hàng" };

type Props = {
  searchParams: { page?: string; status?: string; query?: string };
};

export default async function OrdersPage({ searchParams }: Props) {
  const page = Number(searchParams.page) || 1;
  const status = searchParams.status || "ALL"; // Mặc định lấy tất cả
  const query = searchParams.query || "";

  const { orders, totalPages } = await getOrders({ page, status, query });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
            <ShoppingCart className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">
              Đơn hàng
            </h2>
            <p className="text-sm text-gray-500">
              Quản lý và xử lý đơn đặt hàng từ khách.
            </p>
          </div>
        </div>

        {/* BỘ LỌC NHANH */}
        <div className="flex gap-1 bg-white p-1 rounded-lg border border-gray-200 shadow-sm overflow-x-auto">
          {[
            { id: "ALL", label: "Tất cả" },
            { id: "PENDING", label: "Chờ xác nhận" },
            { id: "PROCESSING", label: "Đang xử lý" },
            { id: "SHIPPING", label: "Đang giao" },
            { id: "DELIVERED", label: "Hoàn thành" },
            { id: "CANCELLED", label: "Đã hủy" },
          ].map((tab) => (
            <Link
              key={tab.id}
              href={`/dashboard/orders?status=${tab.id}`}
              className={`px-3 py-1.5 text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                status === tab.id
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </div>
      </div>

      <OrderTable orders={orders} totalPages={totalPages} currentPage={page} />
    </div>
  );
}
