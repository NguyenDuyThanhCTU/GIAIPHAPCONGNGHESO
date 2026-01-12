import { getOrderById } from "@/actions/orders";
import { OrderDetail } from "@/components/admin/orders/order-detail";
import { notFound } from "next/navigation";

export const metadata = { title: "Chi tiết đơn hàng" };

interface OrderDetailPageProps {
  params: { id: string };
}

export default async function OrderDetailPage({
  params,
}: OrderDetailPageProps) {
  const { id } = params;
  const order = await getOrderById(id);

  if (!order) {
    return notFound();
  }

  return <OrderDetail order={order} />;
}
