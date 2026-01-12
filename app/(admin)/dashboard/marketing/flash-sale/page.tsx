import { getFlashSales, getFlashSaleById } from "@/actions/flash-sale";
import { FlashSaleManager } from "@/components/admin/marketing/flash-sale-manager";
import { FlashSaleDetail, FlashSaleProps } from "@types";
import { Zap } from "lucide-react";

export const metadata = { title: "Chương trình Flash Sale" };

type Props = {
  searchParams: { edit?: string };
};

export default async function FlashSalePage({ searchParams }: Props) {
  const flashSales: FlashSaleProps[] = await getFlashSales();

  // Nếu có param edit, lấy chi tiết để sửa
  let editData = null;
  if (searchParams.edit) {
    editData = await getFlashSaleById(searchParams.edit);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-yellow-100 rounded-lg text-yellow-600">
          <Zap className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Flash Sale
          </h2>
          <p className="text-sm text-gray-500">
            Tạo chiến dịch giảm giá sốc trong khung giờ giới hạn.
          </p>
        </div>
      </div>

      <FlashSaleManager initialData={flashSales} editData={editData} />
    </div>
  );
}
