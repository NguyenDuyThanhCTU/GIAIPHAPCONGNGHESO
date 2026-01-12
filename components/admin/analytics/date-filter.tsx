"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Calendar as CalendarIcon, Filter } from "lucide-react";
import { format, subDays } from "date-fns";

export function DateFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Default value từ URL hoặc 30 ngày trước
  const defaultTo = searchParams.get("to") || format(new Date(), "yyyy-MM-dd");
  const defaultFrom =
    searchParams.get("from") || format(subDays(new Date(), 30), "yyyy-MM-dd");

  const [from, setFrom] = useState(defaultFrom);
  const [to, setTo] = useState(defaultTo);

  const handleApply = () => {
    router.push(`?from=${from}&to=${to}`);
  };

  const handleQuickSelect = (days: number) => {
    const newTo = format(new Date(), "yyyy-MM-dd");
    const newFrom = format(subDays(new Date(), days), "yyyy-MM-dd");
    setFrom(newFrom);
    setTo(newTo);
    router.push(`?from=${newFrom}&to=${newTo}`);
  };

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-2">
        <CalendarIcon className="w-5 h-5 text-gray-500" />
        <span className="text-sm font-medium text-gray-700">Thời gian:</span>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="date"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="border border-gray-300 rounded px-2 py-1 text-sm outline-none focus:border-indigo-500"
        />
        <span className="text-gray-400">-</span>
        <input
          type="date"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="border border-gray-300 rounded px-2 py-1 text-sm outline-none focus:border-indigo-500"
        />
      </div>

      <button
        onClick={handleApply}
        className="px-3 py-1.5 bg-indigo-600 text-white text-sm font-medium rounded hover:bg-indigo-700 flex items-center gap-1"
      >
        <Filter className="w-4 h-4" /> Lọc
      </button>

      <div className="h-6 w-px bg-gray-300 mx-2 hidden sm:block"></div>

      {/* Quick Select Buttons */}
      <div className="flex gap-2">
        <button
          onClick={() => handleQuickSelect(7)}
          className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded text-gray-600"
        >
          7 ngày
        </button>
        <button
          onClick={() => handleQuickSelect(30)}
          className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded text-gray-600"
        >
          30 ngày
        </button>
        <button
          onClick={() => handleQuickSelect(90)}
          className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded text-gray-600"
        >
          3 tháng
        </button>
      </div>
    </div>
  );
}
