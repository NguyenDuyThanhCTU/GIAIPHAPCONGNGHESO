import { getInventoryItems } from "@/actions/inventory";
import { InventoryTable } from "@/components/admin/products/inventory-table";
import { ClipboardList } from "lucide-react";

export const metadata = { title: "Quản lý kho hàng" };

type Props = {
  searchParams: { page?: string; query?: string };
};

export default async function InventoryPage({ searchParams }: Props) {
  const page = Number(searchParams.page) || 1;
  const query = searchParams.query || "";

  const { items, totalPages } = await getInventoryItems({ page, query });

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
          <ClipboardList className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Quản lý Kho hàng
          </h2>
          <p className="text-sm text-gray-500">
            Theo dõi và cập nhật nhanh số lượng tồn kho của tất cả sản phẩm.
          </p>
        </div>
      </div>

      <InventoryTable
        items={items}
        totalPages={totalPages}
        currentPage={page}
      />
    </div>
  );
}
