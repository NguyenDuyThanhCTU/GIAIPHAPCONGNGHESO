import { getShipmentOrders } from "@/actions/shipments";
import { ShipmentTable } from "@/components/admin/orders/shipment-table";
import { Truck } from "lucide-react";

export const metadata = { title: "Vận đơn & Giao hàng" };

type Props = {
  searchParams: { page?: string; status?: string; query?: string };
};

export default async function ShipmentsPage({ searchParams }: Props) {
  const page = Number(searchParams.page) || 1;
  const status = searchParams.status || "";
  const query = searchParams.query || "";

  const { orders, totalPages } = await getShipmentOrders({
    page,
    status,
    query,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
          <Truck className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Vận đơn & Giao hàng
          </h2>
          <p className="text-sm text-gray-500">
            Quản lý giao vận, cập nhật mã vận đơn và theo dõi COD.
          </p>
        </div>
      </div>

      <ShipmentTable
        orders={orders}
        totalPages={totalPages}
        currentPage={page}
      />
    </div>
  );
}
