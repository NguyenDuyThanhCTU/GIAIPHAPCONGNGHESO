import { Package } from "lucide-react";

interface TopProductsProps {
  products: any[];
}

export function TopProducts({ products }: TopProductsProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden h-full">
      <div className="p-4 border-b border-gray-100 bg-gray-50">
        <h3 className="font-bold text-gray-900 flex items-center gap-2">
          <Package className="w-5 h-5 text-indigo-600" /> Top sản phẩm bán chạy
        </h3>
      </div>
      <div className="overflow-y-auto max-h-[400px]">
        <table className="w-full text-sm text-left">
          <thead className="text-gray-500 bg-white border-b border-gray-100 sticky top-0">
            <tr>
              <th className="px-4 py-2 w-10 text-center">#</th>
              <th className="px-4 py-2">Tên sản phẩm</th>
              <th className="px-4 py-2 text-right">Đã bán</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {products.map((p, idx) => (
              <tr key={idx} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-center font-bold text-gray-400">
                  {idx + 1}
                </td>
                <td className="px-4 py-3 font-medium text-gray-900">
                  {p.name}
                </td>
                <td className="px-4 py-3 text-right font-bold text-indigo-600">
                  {p.sold}
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={3} className="text-center py-8 text-gray-400">
                  Không có dữ liệu.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
