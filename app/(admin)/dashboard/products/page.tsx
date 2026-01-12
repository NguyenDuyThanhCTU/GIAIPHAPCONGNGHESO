import { getProducts } from "@/actions/products";
import { ProductTable } from "@components/admin/products/product-table";
import { PackageSearch } from "lucide-react";

export const metadata = { title: "Danh sách sản phẩm" };

type Props = {
  searchParams: { page?: string; query?: string };
};

export default async function ProductsPage({ searchParams }: Props) {
  const page = Number(searchParams.page) || 1;
  const query = searchParams.query || "";

  const { products, totalPages } = await getProducts({ page, query });

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
          <PackageSearch className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Danh sách sản phẩm
          </h2>
          <p className="text-sm text-gray-500">
            Quản lý kho hàng, giá bán và trạng thái sản phẩm.
          </p>
        </div>
      </div>

      <ProductTable
        products={products}
        totalPages={totalPages}
        currentPage={page}
      />
    </div>
  );
}
