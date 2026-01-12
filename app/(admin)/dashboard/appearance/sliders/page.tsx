import { getSliders } from "@/actions/sliders";
import { SliderManager } from "@/components/admin/sliders/slider-manager";
import { Images } from "lucide-react";

export const metadata = { title: "Quản lý Banner & Slider" };

export default async function SlidersPage() {
  const sliders = await getSliders();

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
          <Images className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Banner & Slider
          </h2>
          <p className="text-sm text-gray-500">
            Quản lý các slide chạy trang chủ và các banner quảng cáo.
          </p>
        </div>
      </div>

      <SliderManager initialSliders={sliders} />
    </div>
  );
}
