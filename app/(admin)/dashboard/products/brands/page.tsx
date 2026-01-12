import { getBrands } from "@/actions/brands";
import { BrandManager } from "@/components/admin/products/brand-manager";
import { ShieldCheck } from "lucide-react";

export const metadata = { title: "Quản lý Thương hiệu" };

export default async function BrandsPage() {
  const brands = await getBrands();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Thương hiệu / Nhãn hàng
          </h2>
          <p className="text-sm text-gray-500">
            Quản lý các thương hiệu sản phẩm đang kinh doanh.
          </p>
        </div>
      </div>

      <BrandManager initialData={brands} />
    </div>
  );
}
