import { getProductCategories } from "@/actions/product-categories";
import { ProductCategoryManager } from "@/components/admin/products/category-manager";
import { LayoutGrid } from "lucide-react";

export const metadata = { title: "Danh mục sản phẩm" };

export default async function ProductCategoriesPage() {
  const categories = await getProductCategories();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
          <LayoutGrid className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Danh mục sản phẩm
          </h2>
          <p className="text-sm text-gray-500">
            Phân loại sản phẩm để khách hàng dễ dàng tìm kiếm.
          </p>
        </div>
      </div>

      <ProductCategoryManager initialData={categories} />
    </div>
  );
}
