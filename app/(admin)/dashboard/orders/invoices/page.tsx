import { getInvoices } from "@/actions/invoices";
import { InvoiceTable } from "@/components/admin/orders/invoice-table";
import { FileText } from "lucide-react";

export const metadata = { title: "Quản lý Hóa đơn" };

type Props = {
  searchParams: { page?: string; query?: string };
};

export default async function InvoicesPage({ searchParams }: Props) {
  const page = Number(searchParams.page) || 1;
  const query = searchParams.query || "";

  const { orders, totalPages } = await getInvoices({ page, query });

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-gray-100 rounded-lg text-gray-600">
          <FileText className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Hóa đơn & Chứng từ
          </h2>
          <p className="text-sm text-gray-500">
            Quản lý hóa đơn VAT và in chứng từ cho kế toán.
          </p>
        </div>
      </div>

      <InvoiceTable
        orders={orders}
        totalPages={totalPages}
        currentPage={page}
      />
    </div>
  );
}
