"use client";

import {
  ComposedChart,
  Line,
  Area,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface AnalyticsChartProps {
  data: any[];
}

export function AnalyticsChart({ data }: AnalyticsChartProps) {
  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900 mb-6">
        Biểu đồ tăng trưởng
      </h3>
      <div className="h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data}>
            <CartesianGrid stroke="#f5f5f5" vertical={false} />
            <XAxis
              dataKey="date"
              scale="point"
              padding={{ left: 10, right: 10 }}
              tick={{ fontSize: 12 }}
            />
            <YAxis
              yAxisId="left"
              orientation="left"
              stroke="#4f46e5"
              tickFormatter={(val) => `${val / 1000}k`}
            />
            <YAxis yAxisId="right" orientation="right" stroke="#f59e0b" />
            <Tooltip
              contentStyle={{
                borderRadius: "8px",
                border: "none",
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              }}
              formatter={(value: any, name: string | any) => {
                if (name === "Doanh thu")
                  return new Intl.NumberFormat("vi-VN", {
                    style: "currency",
                    currency: "VND",
                  }).format(value);
                return value;
              }}
            />
            <Legend />
            <Area
              yAxisId="left"
              type="monotone"
              dataKey="revenue"
              name="Doanh thu"
              fill="#e0e7ff"
              stroke="#4f46e5"
              strokeWidth={2}
            />
            <Bar
              yAxisId="right"
              dataKey="orders"
              name="Đơn hàng"
              barSize={20}
              fill="#f59e0b"
              radius={[4, 4, 0, 0]}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
