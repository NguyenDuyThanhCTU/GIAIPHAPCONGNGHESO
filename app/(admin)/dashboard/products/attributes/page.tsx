import { getAttributes } from "@/actions/attributes";
import { AttributeManager } from "@/components/admin/products/attribute-manager";
import { Settings2 } from "lucide-react";

export const metadata = { title: "Thuộc tính sản phẩm" };

export default async function AttributesPage() {
  const attributes = await getAttributes();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
          <Settings2 className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Thuộc tính (Size / Màu)
          </h2>
          <p className="text-sm text-gray-500">
            Quản lý các biến thể sản phẩm.
          </p>
        </div>
      </div>

      <AttributeManager initialAttributes={attributes} />
    </div>
  );
}
