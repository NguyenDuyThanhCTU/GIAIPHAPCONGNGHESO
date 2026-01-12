"use client";

import { Users, Eye, Activity } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface TrafficCardProps {
  onlineUsers: number;
  visitsToday: number;
  chartData: any[];
}

export function TrafficCard({
  onlineUsers,
  visitsToday,
  chartData,
}: TrafficCardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      {/* THẺ ONLINE & HÔM NAY */}
      <div className="md:col-span-1 space-y-4">
        {/* Real-time Online */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Activity className="w-24 h-24 text-green-600" />
          </div>
          <div className="flex items-center gap-2 mb-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-sm font-medium text-gray-500">
              Đang Online
            </span>
          </div>
          <div className="text-4xl font-bold text-gray-900">{onlineUsers}</div>
          <p className="text-xs text-gray-400 mt-1">
            Người dùng hoạt động trong 5 phút qua
          </p>
        </div>

        {/* Visits Today */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-2 text-blue-600">
            <Eye className="w-5 h-5" />
            <span className="text-sm font-medium text-gray-500">
              Truy cập hôm nay
            </span>
          </div>
          <div className="text-3xl font-bold text-gray-900">{visitsToday}</div>
        </div>
      </div>

      {/* BIỂU ĐỒ TRAFFIC 7 NGÀY */}
      <div className="md:col-span-2 bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          Lượt truy cập 7 ngày qua
        </h3>
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#f0f0f0"
              />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12 }}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "8px",
                  border: "none",
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                }}
              />
              <Area
                type="monotone"
                dataKey="visits"
                stroke="#3b82f6"
                fillOpacity={1}
                fill="url(#colorVisits)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
