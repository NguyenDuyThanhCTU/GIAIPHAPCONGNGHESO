import { getProductFormData, getProductById } from "@/actions/products";
import { ProductForm } from "@/components/admin/products/product-form";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export const metadata = { title: "Chỉnh sửa sản phẩm" };

interface EditProductPageProps {
  params: { id: string };
}

export default async function EditProductPage({
  params,
}: EditProductPageProps) {
  const { id } = params;

  // Lấy data song song
  const [product, formData] = await Promise.all([
    getProductById(id),
    getProductFormData(),
  ]);

  if (!product) {
    return notFound();
  }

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
            Chỉnh sửa sản phẩm
          </h2>
          <p className="text-sm text-gray-500">
            Cập nhật thông tin và quản lý biến thể.
          </p>
        </div>
      </div>

      <ProductForm
        categories={formData.categories}
        brands={formData.brands}
        attributes={formData.attributes}
        initialData={product}
      />
    </div>
  );
}
