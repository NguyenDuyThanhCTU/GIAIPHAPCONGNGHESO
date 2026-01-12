import { getProductFormData } from "@/actions/products";
import { ProductForm } from "@/components/admin/products/product-form";
import { Package, ArrowLeft } from "lucide-react";
import Link from "next/link";

export const metadata = { title: "Thêm sản phẩm mới" };

export default async function CreateProductPage() {
  const { categories, brands, attributes } = await getProductFormData();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/products"
          className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 text-gray-600 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Thêm sản phẩm mới
          </h2>
          <p className="text-sm text-gray-500">
            Tạo sản phẩm đơn hoặc sản phẩm có nhiều biến thể.
          </p>
        </div>
      </div>

      <ProductForm
        categories={categories}
        brands={brands}
        attributes={attributes}
      />
    </div>
  );
}
