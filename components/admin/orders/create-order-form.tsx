"use client";

import { createManualOrder, searchProductsForOrder } from "@/actions/orders";
import { useState, useEffect, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Plus,
  Trash2,
  User,
  MapPin,
  Phone,
  CreditCard,
  Save,
} from "lucide-react";

export function CreateOrderForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  // State tìm kiếm
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);

  // State giỏ hàng tạm
  const [selectedItems, setSelectedItems] = useState<any[]>([]);

  // State tài chính
  const [shippingFee, setShippingFee] = useState(0);
  const [discountAmount, setDiscountAmount] = useState(0);

  // --- LOGIC TÌM KIẾM ---
  useEffect(() => {
    const delay = setTimeout(async () => {
      if (query.length > 1) {
        const results = await searchProductsForOrder(query);
        setSearchResults(results);
      } else {
        setSearchResults([]);
      }
    }, 400);
    return () => clearTimeout(delay);
  }, [query]);

  // Thêm vào giỏ
  const addItem = (item: any) => {
    // Check tồn kho
    if (item.stock <= 0) return alert("Sản phẩm này đã hết hàng!");

    setSelectedItems((prev) => {
      const exists = prev.find((i) => i.id === item.id);
      if (exists) {
        if (exists.quantity >= item.stock) {
          alert("Đã đạt giới hạn tồn kho!");
          return prev;
        }
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setQuery("");
    setSearchResults([]);
  };

  // Xóa / Sửa số lượng
  const updateQuantity = (id: string, newQty: number, maxStock: number) => {
    if (newQty < 1) return;
    if (newQty > maxStock) return alert("Vượt quá tồn kho cho phép!");
    setSelectedItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity: newQty } : i))
    );
  };

  const removeItem = (id: string) => {
    setSelectedItems((prev) => prev.filter((i) => i.id !== id));
  };

  // Tính toán
  const totalAmount = selectedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const finalAmount = totalAmount + shippingFee - discountAmount;

  // Submit
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (selectedItems.length === 0)
      return alert("Vui lòng chọn ít nhất 1 sản phẩm");

    const formData = new FormData(e.currentTarget);
    formData.append("items", JSON.stringify(selectedItems));

    startTransition(async () => {
      const res = await createManualOrder(formData);
      if (res.success) {
        router.push("/dashboard/orders");
      } else {
        alert(res.message);
      }
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-20"
    >
      {/* CỘT TRÁI: SẢN PHẨM (2/3) */}
      <div className="lg:col-span-2 space-y-6">
        {/* Search Box */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm relative z-20">
          <h3 className="font-semibold text-gray-900 mb-4">1. Chọn sản phẩm</h3>
          <div className="relative">
            <input
              type="text"
              placeholder="Tìm tên sản phẩm hoặc SKU..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Search className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />

            {/* Dropdown kết quả */}
            {searchResults.length > 0 && (
              <div className="absolute w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-xl max-h-80 overflow-auto">
                {searchResults.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => addItem(item)}
                    className="p-3 hover:bg-gray-50 cursor-pointer flex items-center gap-3 border-b border-gray-100 last:border-0"
                  >
                    <div className="w-10 h-10 bg-gray-100 rounded flex-shrink-0">
                      {item.image && (
                        <img
                          src={item.image}
                          className="w-full h-full object-cover rounded"
                        />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm text-gray-900">
                        {item.name}
                      </div>
                      <div className="text-xs text-gray-500">
                        SKU: {item.sku || "N/A"} | Kho: {item.stock}
                      </div>
                    </div>
                    <div className="font-semibold text-indigo-600 text-sm">
                      {item.price.toLocaleString()}đ
                    </div>
                    <Plus className="w-5 h-5 text-green-600" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Danh sách đã chọn */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden min-h-[300px]">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
              <tr>
                <th className="px-4 py-3">Sản phẩm</th>
                <th className="px-4 py-3">Đơn giá</th>
                <th className="px-4 py-3 w-32">Số lượng</th>
                <th className="px-4 py-3 text-right">Thành tiền</th>
                <th className="px-4 py-3 w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {selectedItems.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-3">
                    <div className="font-medium text-gray-900">{item.name}</div>
                    <div className="text-xs text-gray-500">{item.sku}</div>
                  </td>
                  <td className="px-4 py-3">{item.price.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <input
                      type="number"
                      min="1"
                      max={item.stock}
                      className="w-20 px-2 py-1 border rounded text-center"
                      value={item.quantity}
                      onChange={(e) =>
                        updateQuantity(
                          item.id,
                          parseInt(e.target.value),
                          item.stock
                        )
                      }
                    />
                  </td>
                  <td className="px-4 py-3 text-right font-medium">
                    {(item.price * item.quantity).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {selectedItems.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center py-10 text-gray-400">
                    Chưa có sản phẩm nào trong đơn.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CỘT PHẢI: KHÁCH HÀNG & THANH TOÁN (1/3) */}
      <div className="space-y-6">
        {/* Thông tin khách */}
        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm space-y-4">
          <h3 className="font-semibold text-gray-900 border-b border-gray-100 pb-2">
            2. Khách hàng
          </h3>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tên khách hàng
            </label>
            <div className="relative">
              <input
                name="customerName"
                required
                className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-md text-sm"
                placeholder="Nguyễn Văn A"
              />
              <User className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Số điện thoại
            </label>
            <div className="relative">
              <input
                name="customerPhone"
                required
                className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-md text-sm"
                placeholder="09xxxxxxx"
              />
              <Phone className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Địa chỉ giao hàng
            </label>
            <textarea
              name="shippingAddress"
              required
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              placeholder="Số nhà, Phường/Xã, Quận/Huyện..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Ghi chú đơn hàng
            </label>
            <textarea
              name="note"
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
            />
          </div>
        </div>

        {/* Thanh toán */}
        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm space-y-4">
          <h3 className="font-semibold text-gray-900 border-b border-gray-100 pb-2">
            3. Thanh toán
          </h3>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phương thức
            </label>
            <select
              name="paymentMethod"
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white"
            >
              <option value="COD">Thanh toán khi nhận hàng (COD)</option>
              <option value="BANK_TRANSFER">Chuyển khoản ngân hàng</option>
              <option value="CASH">Tiền mặt (Tại quầy)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Trạng thái thanh toán
            </label>
            <select
              name="paymentStatus"
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white"
            >
              <option value="PENDING">Chưa thanh toán</option>
              <option value="PAID">Đã thanh toán</option>
            </select>
          </div>
        </div>

        {/* Tổng tiền */}
        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm space-y-3">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Tiền hàng</span>
            <span>{totalAmount.toLocaleString()}đ</span>
          </div>
          <div className="flex justify-between text-sm text-gray-600 items-center">
            <span>Phí vận chuyển</span>
            <input
              name="shippingFee"
              type="number"
              min="0"
              className="w-24 text-right border border-gray-300 rounded px-1 py-0.5 text-sm"
              value={shippingFee}
              onChange={(e) => setShippingFee(Number(e.target.value))}
            />
          </div>
          <div className="flex justify-between text-sm text-gray-600 items-center">
            <span>Giảm giá</span>
            <input
              name="discountAmount"
              type="number"
              min="0"
              className="w-24 text-right border border-gray-300 rounded px-1 py-0.5 text-sm"
              value={discountAmount}
              onChange={(e) => setDiscountAmount(Number(e.target.value))}
            />
          </div>
          <div className="border-t border-gray-200 pt-3 flex justify-between items-center">
            <span className="font-bold text-gray-900">Tổng thu</span>
            <span className="font-bold text-xl text-indigo-600">
              {finalAmount.toLocaleString()}đ
            </span>
          </div>

          <button
            disabled={isPending}
            className="w-full mt-4 py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 shadow-md transition-all flex justify-center items-center gap-2"
          >
            {isPending ? (
              "Đang xử lý..."
            ) : (
              <>
                <Save className="w-5 h-5" /> Tạo đơn hàng
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
