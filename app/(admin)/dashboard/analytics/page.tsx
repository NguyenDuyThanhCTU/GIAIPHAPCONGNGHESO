import { getAnalyticsData } from "@/actions/analytics";
import { DateFilter } from "@/components/admin/analytics/date-filter";
import { AnalyticsChart } from "@/components/admin/analytics/analytics-chart";
import { TopProducts } from "@/components/admin/analytics/top-products";
import { BarChart3, TrendingUp, ShoppingBag } from "lucide-react";
import { TrafficCard } from "@components/admin/analytics/traffic-card";
import { getTrafficData } from "@actions/analytics-traffic";

export const metadata = { title: "Báo cáo thống kê" };

type Props = {
  searchParams: { from?: string; to?: string };
};

export default async function AnalyticsPage({ searchParams }: Props) {
  const [analyticsData, trafficData] = await Promise.all([
    getAnalyticsData(searchParams.from, searchParams.to),
    getTrafficData(),
  ]);

  const { summary, chartData, topProducts } = analyticsData;
  const { onlineUsers, visitsToday, chartData: trafficChart } = trafficData;
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">
              Báo cáo chi tiết
            </h2>
            <p className="text-sm text-gray-500">
              Phân tích hiệu quả kinh doanh theo thời gian thực.
            </p>
          </div>
        </div>
      </div>

      {/* Filter */}
      <DateFilter />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-6 text-white shadow-md">
          <div className="flex items-center gap-3 mb-2 opacity-90">
            <TrendingUp className="w-5 h-5" />
            <span className="text-sm font-medium">Doanh thu giai đoạn này</span>
          </div>
          <div className="text-3xl font-bold">
            {new Intl.NumberFormat("vi-VN", {
              style: "currency",
              currency: "VND",
            }).format(summary.totalRevenue)}
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-2 text-gray-500">
            <ShoppingBag className="w-5 h-5" />
            <span className="text-sm font-medium">
              Tổng số đơn hàng thành công
            </span>
          </div>
          <div className="text-3xl font-bold text-gray-900">
            {summary.totalOrders}{" "}
            <span className="text-lg font-normal text-gray-500">đơn</span>
          </div>
        </div>
      </div>

      {/* Charts & Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AnalyticsChart data={chartData} />
        </div>
        <div className="lg:col-span-1">
          <TopProducts products={topProducts} />
        </div>
      </div>
      <TrafficCard
        onlineUsers={onlineUsers}
        visitsToday={visitsToday}
        chartData={trafficChart}
      />
    </div>
  );
}
