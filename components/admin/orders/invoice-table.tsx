"use client";

import { issueInvoice } from "@/actions/invoices";
import { format } from "date-fns";
import {
  Printer,
  FileText,
  CheckCircle,
  Search,
  FileSignature,
  X,
} from "lucide-react";
import { useState, useTransition, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { OrderProps } from "@types";

interface InvoiceTableProps {
  orders: OrderProps[];
  totalPages: number;
  currentPage: number;
}

export function InvoiceTable({
  orders,
  totalPages,
  currentPage,
}: InvoiceTableProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("query") || "");

  // State Modal
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null); // Order đang chọn để sửa/in
  const [mode, setMode] = useState<"EDIT" | "PRINT" | null>(null);
  const [isPending, startTransition] = useTransition();

  // Ref cho vùng in
  const printRef = useRef(null);

  // Search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`?query=${searchTerm}`);
  };

  // Submit cập nhật hóa đơn
  const handleIssueSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.append("id", selectedOrder.id);

    startTransition(async () => {
      const res = await issueInvoice(formData);
      if (res.success) {
        setMode(null);
        setSelectedOrder(null);
        router.refresh();
      } else {
        alert(res.message);
      }
    });
  };

  // Hàm in
  const handlePrint = () => {
    // Gọi lệnh in trình duyệt
    // CSS @media print sẽ lo việc ẩn các phần khác
    window.print();
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
      {/* TOOLBAR */}
      <div className="p-4 border-b border-gray-100 flex justify-between items-center gap-4 print:hidden">
        <form onSubmit={handleSearch} className="relative w-full max-w-md">
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm mã đơn, MST, Số hóa đơn..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
        </form>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto print:hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
            <tr>
              <th className="px-6 py-3">Mã đơn</th>
              <th className="px-6 py-3">Khách hàng / Công ty</th>
              <th className="px-6 py-3">Tổng tiền</th>
              <th className="px-6 py-3">Hóa đơn đỏ</th>
              <th className="px-6 py-3 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-mono text-indigo-600">
                  #{order.code}
                </td>
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-900">
                    {order.customerName}
                  </div>
                  {order.companyName && (
                    <div className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                      <FileText className="w-3 h-3" /> {order.companyName}
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 font-bold text-gray-900">
                  {order.finalAmount.toLocaleString()}đ
                </td>
                <td className="px-6 py-4">
                  {order.invoiceNumber ? (
                    <div className="flex items-center gap-2 text-green-700 bg-green-50 px-2 py-1 rounded w-fit">
                      <CheckCircle className="w-3 h-3" />
                      <span className="font-mono text-xs font-bold">
                        {order.invoiceNumber}
                      </span>
                    </div>
                  ) : (
                    <span className="text-gray-400 italic text-xs">
                      Chưa xuất
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => {
                        setSelectedOrder(order);
                        setMode("EDIT");
                      }}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                      title="Nhập thông tin xuất HD"
                    >
                      <FileSignature className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        setSelectedOrder(order);
                        setMode("PRINT");
                      }}
                      className="p-2 text-gray-600 hover:bg-gray-100 rounded"
                      title="Xem & In"
                    >
                      <Printer className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-10 text-center text-gray-400"
                >
                  Không có hóa đơn nào cần xử lý.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="p-4 border-t border-gray-200 flex justify-center gap-2 print:hidden">
          <button
            disabled={currentPage <= 1}
            onClick={() => router.push(`?page=${currentPage - 1}`)}
            className="px-3 py-1 border rounded disabled:opacity-50 text-sm"
          >
            Trước
          </button>
          <span className="px-3 py-1 text-sm font-medium">
            Trang {currentPage}/{totalPages}
          </span>
          <button
            disabled={currentPage >= totalPages}
            onClick={() => router.push(`?page=${currentPage + 1}`)}
            className="px-3 py-1 border rounded disabled:opacity-50 text-sm"
          >
            Sau
          </button>
        </div>
      )}

      {/* MODAL: NHẬP THÔNG TIN (EDIT MODE) */}
      {mode === "EDIT" && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 print:hidden">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md animate-in zoom-in duration-200">
            <div className="p-4 border-b flex justify-between items-center">
              <h3 className="font-bold">
                Xuất hóa đơn cho #{selectedOrder.code}
              </h3>
              <button
                onClick={() => {
                  setMode(null);
                  setSelectedOrder(null);
                }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleIssueSubmit} className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Số hóa đơn (VAT)
                </label>
                <input
                  name="invoiceNumber"
                  defaultValue={selectedOrder.invoiceNumber || ""}
                  placeholder="VD: HD00123"
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Mã số thuế
                </label>
                <input
                  name="taxId"
                  defaultValue={selectedOrder.taxId || ""}
                  className="w-full border rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Tên công ty
                </label>
                <input
                  name="companyName"
                  defaultValue={selectedOrder.companyName || ""}
                  className="w-full border rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Địa chỉ công ty
                </label>
                <input
                  name="companyAddress"
                  defaultValue={selectedOrder.companyAddress || ""}
                  className="w-full border rounded px-3 py-2"
                />
              </div>
              <button
                disabled={isPending}
                className="w-full bg-indigo-600 text-white py-2 rounded font-medium hover:bg-indigo-700"
              >
                {isPending ? "Đang lưu..." : "Lưu thông tin"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: XEM TRƯỚC & IN (PRINT MODE) */}
      {mode === "PRINT" && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-0 sm:p-4 print:p-0 print:bg-white print:static">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl h-full sm:h-auto overflow-y-auto print:shadow-none print:w-full print:h-auto">
            {/* Header Modal (Ẩn khi in) */}
            <div className="p-4 border-b flex justify-between items-center print:hidden bg-gray-50 sticky top-0">
              <h3 className="font-bold">Xem trước hóa đơn</h3>
              <div className="flex gap-2">
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
                >
                  <Printer className="w-4 h-4" /> In ngay
                </button>
                <button
                  onClick={() => {
                    setMode(null);
                    setSelectedOrder(null);
                  }}
                  className="p-2 bg-gray-200 rounded hover:bg-gray-300"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* NỘI DUNG HÓA ĐƠN (Sẽ được in) */}
            <div className="p-8 print:p-0" id="invoice-content">
              <div className="text-center mb-8">
                <h1 className="text-2xl font-bold uppercase mb-1">
                  Hóa đơn bán hàng
                </h1>
                <p className="text-sm text-gray-500">
                  Mã đơn: #{selectedOrder.code} | Ngày:{" "}
                  {format(new Date(selectedOrder.createdAt), "dd/MM/yyyy")}
                </p>
                {selectedOrder.invoiceNumber && (
                  <p className="text-sm font-mono mt-1">
                    Số VAT: {selectedOrder.invoiceNumber}
                  </p>
                )}
              </div>

              {/* Thông tin 2 bên */}
              <div className="grid grid-cols-2 gap-8 mb-8 text-sm">
                <div>
                  <h4 className="font-bold border-b pb-1 mb-2">
                    Đơn vị bán hàng
                  </h4>
                  <p className="font-bold">CỬA HÀNG ABC STORE</p>
                  <p>Địa chỉ: 123 Đường ABC, Quận 1, TP.HCM</p>
                  <p>Hotline: 0909 123 456</p>
                </div>
                <div>
                  <h4 className="font-bold border-b pb-1 mb-2">Khách hàng</h4>
                  <p className="font-bold">
                    {selectedOrder.companyName || selectedOrder.customerName}
                  </p>
                  {selectedOrder.taxId && <p>MST: {selectedOrder.taxId}</p>}
                  {selectedOrder.companyAddress && (
                    <p>Đ/c: {selectedOrder.companyAddress}</p>
                  )}
                </div>
              </div>

              {/* Bảng sản phẩm */}
              <table className="w-full text-sm mb-8 border-collapse border border-gray-300">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border border-gray-300 p-2 text-left">
                      STT
                    </th>
                    <th className="border border-gray-300 p-2 text-left">
                      Tên sản phẩm
                    </th>
                    <th className="border border-gray-300 p-2 text-center">
                      SL
                    </th>
                    <th className="border border-gray-300 p-2 text-right">
                      Đơn giá
                    </th>
                    <th className="border border-gray-300 p-2 text-right">
                      Thành tiền
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {selectedOrder.items.map((item: any, idx: number) => (
                    <tr key={idx}>
                      <td className="border border-gray-300 p-2 text-center">
                        {idx + 1}
                      </td>
                      <td className="border border-gray-300 p-2">
                        {item.productName}
                      </td>
                      <td className="border border-gray-300 p-2 text-center">
                        {item.quantity}
                      </td>
                      <td className="border border-gray-300 p-2 text-right">
                        {item.price.toLocaleString()}
                      </td>
                      <td className="border border-gray-300 p-2 text-right">
                        {(item.price * item.quantity).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td
                      colSpan={4}
                      className="border border-gray-300 p-2 text-right font-bold"
                    >
                      Tổng cộng:
                    </td>
                    <td className="border border-gray-300 p-2 text-right font-bold">
                      {selectedOrder.finalAmount.toLocaleString()}đ
                    </td>
                  </tr>
                </tfoot>
              </table>

              {/* Chữ ký */}
              <div className="grid grid-cols-2 text-center mt-12 gap-10">
                <div>
                  <p className="font-bold">Người mua hàng</p>
                  <p className="text-xs italic">(Ký, ghi rõ họ tên)</p>
                </div>
                <div>
                  <p className="font-bold">Người bán hàng</p>
                  <p className="text-xs italic">(Ký, đóng dấu)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global Style cho Print */}
      <style jsx global>{`
        @media print {
          body > *:not(.fixed) {
            display: none;
          } /* Ẩn body chính */
          .fixed {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: auto;
            background: white;
            z-index: 9999;
          }
          .print\\:hidden {
            display: none !important;
          }
          .print\\:p-0 {
            padding: 0 !important;
          }
          .print\\:shadow-none {
            shadow: none !important;
          }
          /* Đảm bảo modal chiếm full trang khi in */
          .fixed > div {
            max-width: 100% !important;
            box-shadow: none !important;
            border: none !important;
          }
        }
      `}</style>
    </div>
  );
}
