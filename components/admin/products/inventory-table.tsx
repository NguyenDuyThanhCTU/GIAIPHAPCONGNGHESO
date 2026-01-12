"use client";

import { updateQuickStock, type InventoryItem } from "@/actions/inventory";
import { useState, useTransition } from "react";
import { Save, AlertTriangle, Check, Search, Package } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

interface InventoryTableProps {
  items: InventoryItem[];
  totalPages: number;
  currentPage: number;
}

export function InventoryTable({
  items,
  totalPages,
  currentPage,
}: InventoryTableProps) {
  const router = useRouter();
  const searchParams: any = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("query") || "");

  // State lưu trữ các thay đổi chưa save: { "ID_ITEM": so_luong_moi }
  const [changes, setChanges] = useState<Record<string, number>>({});
  const [successIds, setSuccessIds] = useState<string[]>([]); // Để hiện dấu tick xanh khi save xong

  // Xử lý thay đổi input
  const handleStockChange = (id: string, val: string) => {
    const num = parseInt(val);
    if (!isNaN(num) && num >= 0) {
      setChanges((prev) => ({ ...prev, [id]: num }));
    }
  };

  // Xử lý lưu từng dòng
  const handleSave = (id: string, type: "PRODUCT" | "VARIANT") => {
    const newStock = changes[id];
    if (newStock === undefined) return;

    startTransition(async () => {
      const res = await updateQuickStock(id, type, newStock);
      if (res.success) {
        // Xóa khỏi danh sách change
        const newChanges = { ...changes };
        delete newChanges[id];
        setChanges(newChanges);

        // Hiện thông báo thành công tạm thời
        setSuccessIds((prev) => [...prev, id]);
        setTimeout(
          () => setSuccessIds((prev) => prev.filter((pid) => pid !== id)),
          2000
        );

        router.refresh(); // Refresh để lấy data mới nhất
      } else {
        alert(res.message);
      }
    });
  };

  // Search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    params.set("page", "1");
    if (searchTerm) params.set("query", searchTerm);
    else params.delete("query");
    router.push(`/dashboard/products/inventory?${params.toString()}`);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
      {/* HEADER */}
      <div className="p-4 border-b border-gray-100 flex justify-between items-center gap-4">
        <form onSubmit={handleSearch} className="relative w-full max-w-md">
          <input
            type="text"
            placeholder="Tìm theo tên hoặc SKU..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
        </form>

        {/* Chú thích màu sắc */}
        <div className="hidden sm:flex items-center gap-3 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-500"></span> Sẵn hàng
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-yellow-500"></span> Sắp hết
            (&lt;10)
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-red-500"></span> Hết hàng
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 w-16">Ảnh</th>
              <th className="px-6 py-3">SKU</th>
              <th className="px-6 py-3">Tên sản phẩm / Biến thể</th>
              <th className="px-6 py-3 w-40 text-center">Tồn kho hiện tại</th>
              <th className="px-6 py-3 w-24">Cập nhật</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {items.map((item) => {
              const currentStock =
                changes[item.id] !== undefined ? changes[item.id] : item.stock;
              const isChanged =
                changes[item.id] !== undefined &&
                changes[item.id] !== item.stock;
              const isSuccess = successIds.includes(item.id);

              // Màu trạng thái
              let statusColor = "bg-green-100 text-green-800";
              if (item.stock === 0) statusColor = "bg-red-100 text-red-800";
              else if (item.stock < 10)
                statusColor = "bg-yellow-100 text-yellow-800";

              return (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-3">
                    <div className="w-10 h-10 rounded border border-gray-200 p-0.5 bg-white overflow-hidden">
                      {item.image ? (
                        <img
                          src={item.image}
                          className="w-full h-full object-cover rounded-sm"
                          alt=""
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                          <Package className="w-4 h-4 text-gray-400" />
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-3 font-mono text-xs text-gray-500">
                    {item.sku || "N/A"}
                  </td>
                  <td className="px-6 py-3">
                    <div className="font-medium text-gray-900">{item.name}</div>
                    {item.productName && (
                      <div className="text-xs text-gray-500">
                        Thuộc: {item.productName}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-3 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <input
                        type="number"
                        min="0"
                        className={`w-20 px-2 py-1 border rounded text-center focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                          isChanged
                            ? "border-indigo-500 bg-indigo-50"
                            : "border-gray-300"
                        }`}
                        value={currentStock}
                        onChange={(e) =>
                          handleStockChange(item.id, e.target.value)
                        }
                      />
                    </div>
                    {item.stock <= 5 && (
                      <div className="text-[10px] text-red-500 mt-1 flex items-center justify-center gap-1">
                        <AlertTriangle className="w-3 h-3" /> Cảnh báo
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-3">
                    {isChanged ? (
                      <button
                        onClick={() => handleSave(item.id, item.type)}
                        disabled={isPending}
                        className="p-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 shadow-sm transition-colors w-full flex justify-center"
                        title="Lưu thay đổi"
                      >
                        <Save className="w-4 h-4" />
                      </button>
                    ) : isSuccess ? (
                      <div className="flex justify-center text-green-600 animate-in zoom-in">
                        <Check className="w-5 h-5" />
                      </div>
                    ) : (
                      <span
                        className={`block w-full text-center text-xs px-2 py-1 rounded-full ${statusColor}`}
                      >
                        {item.stock}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
            {items.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-8 text-gray-500">
                  Không tìm thấy sản phẩm nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="p-4 border-t border-gray-200 flex justify-center gap-2">
          <button
            disabled={currentPage <= 1}
            onClick={() =>
              router.push(
                `/dashboard/products/inventory?page=${
                  currentPage - 1
                }&query=${searchTerm}`
              )
            }
            className="px-3 py-1 border rounded hover:bg-gray-50 disabled:opacity-50 text-sm"
          >
            Trước
          </button>
          <span className="px-3 py-1 text-sm font-medium">
            Trang {currentPage} / {totalPages}
          </span>
          <button
            disabled={currentPage >= totalPages}
            onClick={() =>
              router.push(
                `/dashboard/products/inventory?page=${
                  currentPage + 1
                }&query=${searchTerm}`
              )
            }
            className="px-3 py-1 border rounded hover:bg-gray-50 disabled:opacity-50 text-sm"
          >
            Sau
          </button>
        </div>
      )}
    </div>
  );
}
