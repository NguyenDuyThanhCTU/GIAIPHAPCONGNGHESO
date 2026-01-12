"use client";

import {
  upsertFlashSale,
  deleteFlashSale,
  searchProductsForSale,
} from "@/actions/flash-sale";
import { format } from "date-fns";
import { useState, useTransition, useEffect } from "react";
import {
  Edit,
  Trash2,
  Zap,
  Save,
  X,
  Search,
  Plus,
  Package,
} from "lucide-react";
import { FlashSaleProps, FlashSaleDetail } from "@types";

interface FlashSaleManagerProps {
  initialData: FlashSaleProps[]; // Danh sách Flash Sale
  editData?: FlashSaleDetail; // Chi tiết 1 Flash Sale (nếu đang ở chế độ sửa)
}

export function FlashSaleManager({
  initialData,
  editData,
}: FlashSaleManagerProps) {
  const [flashSales, setFlashSales] = useState(initialData);
  const [isFormOpen, setIsFormOpen] = useState(!!editData);
  const [isPending, startTransition] = useTransition();

  // --- FORM STATE ---
  const [name, setName] = useState(editData?.name || "");
  const [startTime, setStartTime] = useState(
    editData?.startTime
      ? new Date(editData.startTime).toISOString().slice(0, 16)
      : ""
  );
  const [endTime, setEndTime] = useState(
    editData?.endTime
      ? new Date(editData.endTime).toISOString().slice(0, 16)
      : ""
  );
  const [isActive, setIsActive] = useState(editData ? editData.isActive : true);

  // Danh sách sản phẩm trong Flash Sale
  const [selectedItems, setSelectedItems] = useState<any[]>(() => {
    if (editData?.items) {
      return editData.items.map((item: any) => ({
        productId: item.productId,
        productName: item.product.name,
        productImage: item.product.image,
        originalPrice: item.product.price,
        salePrice: item.salePrice,
        stock: item.stock,
      }));
    }
    return [];
  });

  // State tìm kiếm sản phẩm
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);

  // --- LOGIC TÌM KIẾM ---
  useEffect(() => {
    const delayDebounce = setTimeout(async () => {
      if (searchQuery.length > 1) {
        const results = await searchProductsForSale(searchQuery);
        setSearchResults(results);
      } else {
        setSearchResults([]);
      }
    }, 500); // Debounce 500ms
    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  const addProduct = (product: any) => {
    // Kiểm tra đã có chưa
    if (selectedItems.find((i) => i.productId === product.id)) return;

    setSelectedItems((prev) => [
      ...prev,
      {
        productId: product.id,
        productName: product.name,
        productImage: product.image,
        originalPrice: product.price,
        salePrice: product.price * 0.9, // Mặc định giảm 10%
        stock: 10, // Mặc định số lượng 10
      },
    ]);
    setSearchQuery(""); // Clear search
    setSearchResults([]);
  };

  const removeProduct = (idx: number) => {
    setSelectedItems((prev) => prev.filter((_, i) => i !== idx));
  };

  // Thay đổi giá/số lượng trong bảng
  const updateItem = (idx: number, field: string, value: string) => {
    const newItems = [...selectedItems];
    newItems[idx][field] = Number(value);
    setSelectedItems(newItems);
  };

  // --- SUBMIT ---
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    if (editData) formData.append("id", editData.id);
    formData.append("items", JSON.stringify(selectedItems));

    startTransition(async () => {
      const res = await upsertFlashSale(formData);
      if (res.success) {
        window.location.href = "/dashboard/marketing/flash-sale"; // Reload full page để reset state
      } else {
        alert(res.message);
      }
    });
  };

  const handleDelete = (id: string) => {
    if (confirm("Xóa chương trình Flash Sale này?")) {
      startTransition(async () => {
        await deleteFlashSale(id);
        window.location.reload();
      });
    }
  };

  if (isFormOpen) {
    // --- GIAO DIỆN FORM (Thêm/Sửa) ---
    return (
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-500" />{" "}
            {editData ? "Cập nhật Flash Sale" : "Tạo chương trình Flash Sale"}
          </h3>
          <button
            onClick={() =>
              (window.location.href = "/dashboard/marketing/flash-sale")
            }
            className="p-2 bg-gray-100 rounded-full hover:bg-gray-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tên chương trình
              </label>
              <input
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                placeholder="VD: 11.11 Siêu Sale"
              />
            </div>
            <div className="flex items-end pb-2">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="isActive"
                  value="true"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded"
                />
                <label className="text-sm text-gray-700">
                  Kích hoạt chương trình
                </label>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Bắt đầu
              </label>
              <input
                type="datetime-local"
                name="startTime"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Kết thúc
              </label>
              <input
                type="datetime-local"
                name="endTime"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h4 className="font-semibold text-gray-900 mb-3">
              Sản phẩm tham gia
            </h4>

            {/* SEARCH BOX */}
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="Tìm kiếm sản phẩm (Tên hoặc SKU)..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-400 outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />

              {/* SEARCH RESULTS DROPDOWN */}
              {searchResults.length > 0 && (
                <div className="absolute z-10 w-full bg-white shadow-lg border border-gray-200 rounded-md mt-1 max-h-60 overflow-auto">
                  {searchResults.map((prod) => (
                    <div
                      key={prod.id}
                      onClick={() => addProduct(prod)}
                      className="p-3 hover:bg-gray-50 cursor-pointer flex items-center gap-3 border-b border-gray-100 last:border-0"
                    >
                      <div className="w-8 h-8 bg-gray-100 rounded flex-shrink-0">
                        {prod.image && (
                          <img
                            src={prod.image}
                            className="w-full h-full object-cover rounded"
                          />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium">{prod.name}</div>
                        <div className="text-xs text-gray-500">
                          SKU: {prod.sku || "N/A"} - Giá gốc:{" "}
                          {prod.price.toLocaleString()}đ
                        </div>
                      </div>
                      <Plus className="w-4 h-4 text-green-600" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* SELECTED ITEMS TABLE */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 font-medium text-gray-600">
                  <tr>
                    <th className="px-4 py-2">Sản phẩm</th>
                    <th className="px-4 py-2">Giá gốc</th>
                    <th className="px-4 py-2 w-32">Giá Sale</th>
                    <th className="px-4 py-2 w-24">Số lượng</th>
                    <th className="px-4 py-2 w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {selectedItems.map((item, idx) => (
                    <tr key={idx}>
                      <td className="px-4 py-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gray-100 rounded border border-gray-200 flex-shrink-0">
                            {item.productImage && (
                              <img
                                src={item.productImage}
                                className="w-full h-full object-cover rounded"
                              />
                            )}
                          </div>
                          <span
                            className="line-clamp-1 max-w-[200px]"
                            title={item.productName}
                          >
                            {item.productName}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-2 text-gray-500">
                        {item.originalPrice.toLocaleString()}đ
                      </td>
                      <td className="px-4 py-2">
                        <input
                          type="number"
                          min="0"
                          className="w-full border border-gray-300 rounded px-2 py-1 text-xs font-bold text-red-600"
                          value={item.salePrice}
                          onChange={(e) =>
                            updateItem(idx, "salePrice", e.target.value)
                          }
                        />
                      </td>
                      <td className="px-4 py-2">
                        <input
                          type="number"
                          min="1"
                          className="w-full border border-gray-300 rounded px-2 py-1 text-xs"
                          value={item.stock}
                          onChange={(e) =>
                            updateItem(idx, "stock", e.target.value)
                          }
                        />
                      </td>
                      <td className="px-4 py-2 text-right">
                        <button
                          type="button"
                          onClick={() => removeProduct(idx)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {selectedItems.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="text-center py-6 text-gray-400"
                      >
                        Chưa chọn sản phẩm nào.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={() =>
                (window.location.href = "/dashboard/marketing/flash-sale")
              }
              className="px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200 font-medium text-gray-600"
            >
              Hủy
            </button>
            <button
              disabled={isPending}
              className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 font-medium disabled:opacity-50"
            >
              {isPending ? "Đang lưu..." : "Lưu chương trình"}
            </button>
          </div>
        </form>
      </div>
    );
  }

  // --- GIAO DIỆN DANH SÁCH ---
  return (
    <div className="space-y-6">
      <button
        onClick={() => setIsFormOpen(true)}
        className="flex items-center gap-2 px-4 py-2 bg-yellow-500 text-white text-sm font-medium rounded-lg hover:bg-yellow-600 shadow-sm"
      >
        <Plus className="w-4 h-4" /> Tạo Flash Sale mới
      </button>

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-100">
            <tr>
              <th className="px-6 py-3">Tên chương trình</th>
              <th className="px-6 py-3">Thời gian</th>
              <th className="px-6 py-3 text-center">Sản phẩm</th>
              <th className="px-6 py-3">Trạng thái</th>
              <th className="px-6 py-3 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {flashSales.map((sale) => {
              const now = new Date();
              const start = new Date(sale.startTime);
              const end = new Date(sale.endTime);
              let statusLabel = (
                <span className="text-gray-500 bg-gray-100 px-2 py-1 rounded-full text-xs">
                  Sắp diễn ra
                </span>
              );

              if (!sale.isActive)
                statusLabel = (
                  <span className="text-gray-500 bg-gray-200 px-2 py-1 rounded-full text-xs">
                    Đã tắt
                  </span>
                );
              else if (now > end)
                statusLabel = (
                  <span className="text-red-700 bg-red-100 px-2 py-1 rounded-full text-xs">
                    Đã kết thúc
                  </span>
                );
              else if (now >= start && now <= end)
                statusLabel = (
                  <span className="text-green-700 bg-green-100 px-2 py-1 rounded-full text-xs animate-pulse">
                    Đang diễn ra
                  </span>
                );

              return (
                <tr key={sale.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">
                    {sale.name}
                  </td>
                  <td className="px-6 py-4 text-gray-600 text-xs">
                    <div>{format(start, "HH:mm dd/MM/yyyy")}</div>
                    <div className="text-gray-400">đến</div>
                    <div>{format(end, "HH:mm dd/MM/yyyy")}</div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700">
                      {sale._count?.items || 0}
                    </span>
                  </td>
                  <td className="px-6 py-4">{statusLabel}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() =>
                          (window.location.href = `/dashboard/marketing/flash-sale?edit=${sale.id}`)
                        }
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(sale.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {flashSales.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-10 text-center text-gray-400"
                >
                  Chưa có chương trình nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
