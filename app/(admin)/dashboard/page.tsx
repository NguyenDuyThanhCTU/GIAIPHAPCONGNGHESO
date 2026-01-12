import { getDashboardData } from "@/actions/dashboard";
import { OverviewCards } from "@/components/admin/dashboard/overview-cards";
import { OverviewChart } from "@/components/admin/dashboard/overview-chart";
import { RecentOrders } from "@/components/admin/dashboard/recent-orders";
import { LayoutDashboard } from "lucide-react";

export const metadata = { title: "Bảng điều khiển" };

export default async function DashboardPage() {
  const data = await getDashboardData();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
          <LayoutDashboard className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Bảng điều khiển
          </h2>
          <p className="text-sm text-gray-500">
            Tổng quan tình hình kinh doanh của cửa hàng.
          </p>
        </div>
      </div>

      {/* 1. Các thẻ chỉ số */}
      <OverviewCards data={data} />

      {/* 2. Biểu đồ & Danh sách đơn hàng */}
      <div className="grid grid-cols-1 lg:grid-cols-7 gap-6">
        <div className="lg:col-span-4">
          <OverviewChart data={data.chartData} />
        </div>
        <div className="lg:col-span-3">
          <RecentOrders orders={data.recentOrders} />
        </div>
      </div>

      {/* 3. Sản phẩm bán chạy (Có thể thêm nếu muốn hiển thị thêm) */}
      {/* Bạn có thể tạo thêm component TopProducts tương tự RecentOrders */}
    </div>
  );
}
