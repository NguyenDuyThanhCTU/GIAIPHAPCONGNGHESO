import { CreateOrderForm } from "@/components/admin/orders/create-order-form";
import { PlusCircle } from "lucide-react";

export const metadata = { title: "Tạo đơn hàng thủ công" };

export default function CreateOrderPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-green-100 rounded-lg text-green-600">
          <PlusCircle className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Tạo đơn hàng
          </h2>
          <p className="text-sm text-gray-500">
            Tạo đơn cho khách mua tại quầy hoặc qua điện thoại.
          </p>
        </div>
      </div>

      <CreateOrderForm />
    </div>
  );
}
