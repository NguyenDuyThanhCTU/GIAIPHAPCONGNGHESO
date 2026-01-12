import { DollarSign, Users, Package, ShoppingBag } from "lucide-react";

interface OverviewCardsProps {
  data: {
    totalRevenue: number;
    totalOrders: number;
    totalCustomers: number;
    totalProducts: number;
  };
}

export function OverviewCards({ data }: OverviewCardsProps) {
  const formatCurrency = (val: number) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(val);

  const cards = [
    {
      title: "Tổng Doanh Thu",
      value: formatCurrency(data.totalRevenue),
      icon: DollarSign,
      color: "text-green-600 bg-green-100",
    },
    {
      title: "Tổng Đơn Hàng",
      value: `+${data.totalOrders}`,
      icon: ShoppingBag,
      color: "text-blue-600 bg-blue-100",
    },
    {
      title: "Khách Hàng",
      value: `+${data.totalCustomers}`,
      icon: Users,
      color: "text-orange-600 bg-orange-100",
    },
    {
      title: "Sản Phẩm",
      value: `+${data.totalProducts}`,
      icon: Package,
      color: "text-purple-600 bg-purple-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, idx) => (
        <div
          key={idx}
          className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between"
        >
          <div>
            <p className="text-sm font-medium text-gray-500">{card.title}</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">
              {card.value}
            </h3>
          </div>
          <div className={`p-3 rounded-full ${card.color}`}>
            <card.icon className="w-6 h-6" />
          </div>
        </div>
      ))}
    </div>
  );
}
