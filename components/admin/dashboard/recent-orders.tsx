import { format } from "date-fns";
import { User } from "lucide-react";
import Link from "next/link";

interface RecentOrdersProps {
  orders: any[];
}

export function RecentOrders({ orders }: RecentOrdersProps) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-gray-900">Đơn hàng mới nhất</h3>
        <Link
          href="/dashboard/orders"
          className="text-sm text-indigo-600 hover:underline"
        >
          Xem tất cả
        </Link>
      </div>
      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order.id} className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
                {order.user?.avatar ? (
                  <img
                    src={order.user?.avatar}
                    className="w-full h-full object-cover"
                    alt=""
                  />
                ) : (
                  <User className="w-5 h-5 text-gray-400" />
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {order.customerName}
                </p>
                <p className="text-xs text-gray-500">
                  {order.user?.email || `#${order.code}`}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">
                {new Intl.NumberFormat("vi-VN", {
                  style: "currency",
                  currency: "VND",
                }).format(order.finalAmount)}
              </p>
              <p className="text-xs text-gray-500">
                {format(new Date(order.createdAt), "dd/MM")}
              </p>
            </div>
          </div>
        ))}
        {orders.length === 0 && (
          <p className="text-sm text-gray-500">Chưa có đơn hàng nào.</p>
        )}
      </div>
    </div>
  );
}
