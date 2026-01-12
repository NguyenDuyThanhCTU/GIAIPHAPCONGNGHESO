import { getCoupons } from "@/actions/coupons";
import { CouponManager } from "@/components/admin/marketing/coupon-manager";
import { CouponProps } from "@types";
import { Ticket } from "lucide-react";

export const metadata = { title: "Quản lý Mã giảm giá" };

export default async function CouponsPage() {
  const coupons: CouponProps[] = await getCoupons();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-pink-100 rounded-lg text-pink-600">
          <Ticket className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Mã giảm giá (Coupon)
          </h2>
          <p className="text-sm text-gray-500">
            Tạo mã khuyến mãi để gửi tặng khách hàng.
          </p>
        </div>
      </div>

      <CouponManager initialData={coupons} />
    </div>
  );
}
