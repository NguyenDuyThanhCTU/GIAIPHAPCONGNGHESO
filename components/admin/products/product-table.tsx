"use client";

import { deleteProduct } from "@/actions/products";
import { ProductProps } from "@types";
import { format } from "date-fns";
import {
  Edit,
  Trash2,
  Package,
  Search,
  Plus,
  Layers,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useTransition, useState } from "react";

interface ProductTableProps {
  products: ProductProps[];
  totalPages: number;
  currentPage: number;
}

export function ProductTable({
  products,
  totalPages,
  currentPage,
}: ProductTableProps) {
  const router = useRouter();
  const searchParams: any = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("query") || "");

  // Format tiền tệ VNĐ
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);
  };

  // --- LOGIC TÌM KIẾM ---
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    params.set("page", "1");
    if (searchTerm) params.set("query", searchTerm);
    else params.delete("query");
    router.push(`/dashboard/products?${params.toString()}`);
  };

  // --- LOGIC XÓA ---
  const handleDelete = (id: string) => {
    if (
      confirm(
        "Hành động này sẽ xóa sản phẩm và toàn bộ biến thể liên quan. Bạn chắc chắn chứ?"
      )
    ) {
      startTransition(async () => {
        const res = await deleteProduct(id);
        if (!res.success) alert(res.message);
      });
    }
  };

  // --- LOGIC HIỂN THỊ GIÁ ---
  const renderPrice = (product: any) => {
    if (product.type === "SIMPLE") {
      return (
        <div>
          <div className="font-medium text-indigo-600">
            {formatCurrency(product.salePrice || product.price)}
          </div>
          {product.salePrice && (
            <div className="text-xs text-gray-400 line-through">
              {formatCurrency(product.price)}
            </div>
          )}
        </div>
      );
    } else {
      // Logic cho Variable: Tìm Min - Max
      if (!product.variants || product.variants.length === 0)
        return <span className="text-red-500 text-xs">Chưa có biến thể</span>;

      const prices = product.variants.map((v: any) => v.salePrice || v.price);
      const minPrice = Math.min(...prices);
      const maxPrice = Math.max(...prices);

      return (
        <div className="font-medium text-indigo-600">
          {minPrice === maxPrice
            ? formatCurrency(minPrice)
            : `${formatCurrency(minPrice)} - ${formatCurrency(maxPrice)}`}
        </div>
      );
    }
  };

  // --- LOGIC HIỂN THỊ KHO ---
  const renderStock = (product: any) => {
    let stock = 0;
    if (product.type === "SIMPLE") {
      stock = product.stock;
    } else {
      // Tổng kho các biến thể
      stock =
        product.variants?.reduce(
          (sum: number, v: any) => sum + (v.stock || 0),
          0
        ) || 0;
    }

    return (
      <span
        className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
          stock > 0 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
        }`}
      >
        {stock > 0 ? `${stock} sẵn hàng` : "Hết hàng"}
      </span>
    );
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
      {/* TOOLBAR */}
      <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row justify-between gap-4 items-center">
        <form onSubmit={handleSearch} className="relative w-full sm:w-96">
          <input
            type="text"
            placeholder="Tìm theo tên hoặc SKU..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
        </form>

        <Link
          href="/dashboard/products/create"
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap"
        >
          <Plus className="w-4 h-4" /> Thêm sản phẩm
        </Link>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 w-16">Ảnh</th>
              <th className="px-6 py-3">Tên sản phẩm</th>
              <th className="px-6 py-3">Giá bán</th>
              <th className="px-6 py-3">Kho hàng</th>
              <th className="px-6 py-3">Trạng thái</th>
              <th className="px-6 py-3 text-right">Hành động</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="px-6 py-3">
                  <div className="w-12 h-12 rounded border border-gray-200 p-0.5 bg-white overflow-hidden flex items-center justify-center">
                    {product.image ? (
                      <img
                        src={product.image}
                        className="w-full h-full object-cover rounded-sm"
                        alt=""
                      />
                    ) : (
                      <Package className="w-6 h-6 text-gray-300" />
                    )}
                  </div>
                </td>
                <td className="px-6 py-3">
                  <div
                    className="font-medium text-gray-900 max-w-[200px] truncate"
                    title={product.name}
                  >
                    {product.name}
                  </div>
                  <div className="flex gap-2 text-xs text-gray-500 mt-1">
                    <span className="bg-gray-100 px-1.5 py-0.5 rounded">
                      {product.sku ||
                        (product.type === "VARIABLE" ? "N/A" : "No SKU")}
                    </span>
                    {product.category && (
                      <span>• {product.category.title}</span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-3">{renderPrice(product)}</td>
                <td className="px-6 py-3">
                  {renderStock(product)}
                  {product.type === "VARIABLE" && (
                    <div className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
                      <Layers className="w-3 h-3" /> {product.variants.length}{" "}
                      biến thể
                    </div>
                  )}
                </td>
                <td className="px-6 py-3">
                  {product.status === "ACTIVE" ? (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                      Đang bán
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                      Bản nháp
                    </span>
                  )}
                </td>
                <td className="px-6 py-3 text-right">
                  <div className="flex justify-end gap-2">
                    <Link
                      href={`/dashboard/products/${product.id}`}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                      title="Sửa"
                    >
                      <Edit className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
                      title="Xóa"
                      disabled={isPending}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-10 text-center text-gray-500 flex flex-col items-center justify-center"
                >
                  <AlertCircle className="w-10 h-10 text-gray-300 mb-2" />
                  <p>Chưa có sản phẩm nào.</p>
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
                `/dashboard/products?page=${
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
                `/dashboard/products?page=${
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
