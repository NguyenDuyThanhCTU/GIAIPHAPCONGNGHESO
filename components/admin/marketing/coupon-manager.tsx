"use client";

import { upsertCoupon, deleteCoupon } from "@/actions/coupons";
import { format } from "date-fns";
import { useState, useTransition } from "react";
import { Edit, Trash2, Ticket, Save, X, RotateCcw } from "lucide-react";
import { CouponProps } from "@types";

export function CouponManager({ initialData }: { initialData: CouponProps[] }) {
  const [coupons, setCoupons] = useState(initialData);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [isPending, startTransition] = useTransition();

  // Helper format ngày cho input datetime-local (YYYY-MM-DDTHH:mm)
  const formatDateForInput = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toISOString().slice(0, 16); // Cắt lấy phần yyyy-MM-ddThh:mm
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    if (editingItem) formData.append("id", editingItem.id);

    startTransition(async () => {
      const res = await upsertCoupon(formData);
      if (res.success) window.location.reload();
      else alert(res.message);
    });
  };

  const handleDelete = (id: string) => {
    if (confirm("Xóa mã giảm giá này?")) {
      startTransition(async () => {
        const res = await deleteCoupon(id);
        if (res.success) window.location.reload();
      });
    }
  };

  const handleEdit = (item: any) => {
    setEditingItem(item);
  };

  const handleCancel = () => {
    setEditingItem(null);
  };

  // Helper sinh mã ngẫu nhiên
  const generateCode = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    // Tìm input name="code" và gán value (đây là cách nhanh, hoặc dùng state)
    const input = document.querySelector(
      'input[name="code"]'
    ) as HTMLInputElement;
    if (input) input.value = code;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-20">
      {/* FORM (Cột trái) */}
      <div className="lg:col-span-1">
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm sticky top-6">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            {editingItem ? (
              <>
                <Edit className="w-4 h-4" /> Sửa Mã giảm giá
              </>
            ) : (
              <>
                <Ticket className="w-4 h-4" /> Tạo Mã mới
              </>
            )}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mã Code
              </label>
              <div className="flex gap-2">
                <input
                  name="code"
                  defaultValue={editingItem?.code || ""}
                  key={editingItem?.id || "new-code"}
                  required
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md uppercase font-mono font-bold text-indigo-600 focus:ring-1 focus:ring-indigo-500 outline-none"
                  placeholder="VD: SALE50"
                />
                <button
                  type="button"
                  onClick={generateCode}
                  className="p-2 bg-gray-100 rounded hover:bg-gray-200 text-gray-600"
                  title="Sinh mã ngẫu nhiên"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Loại giảm
                </label>
                <select
                  name="type"
                  defaultValue={editingItem?.type || "PERCENT"}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="PERCENT">Phần trăm (%)</option>
                  <option value="FIXED">Số tiền (₫)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Giá trị giảm
                </label>
                <input
                  type="number"
                  name="value"
                  required
                  min="0"
                  defaultValue={editingItem?.value || ""}
                  key={editingItem?.id || "new-val"}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                  placeholder="10 hoặc 50000"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Đơn tối thiểu (₫)
              </label>
              <input
                type="number"
                name="minOrderValue"
                min="0"
                defaultValue={editingItem?.minOrderValue || 0}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Bắt đầu
                </label>
                <input
                  type="datetime-local"
                  name="startDate"
                  required
                  defaultValue={formatDateForInput(editingItem?.startDate)}
                  className="w-full px-2 py-2 border border-gray-300 rounded-md text-xs"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Kết thúc
                </label>
                <input
                  type="datetime-local"
                  name="endDate"
                  required
                  defaultValue={formatDateForInput(editingItem?.endDate)}
                  className="w-full px-2 py-2 border border-gray-300 rounded-md text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Giới hạn lượt dùng
              </label>
              <input
                type="number"
                name="usageLimit"
                min="1"
                defaultValue={editingItem?.usageLimit || ""}
                placeholder="Bỏ trống nếu không giới hạn"
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                name="isActive"
                value="true"
                id="isActive"
                defaultChecked={editingItem ? editingItem.isActive : true}
                className="w-4 h-4 text-indigo-600 rounded"
              />
              <label htmlFor="isActive" className="text-sm text-gray-700">
                Kích hoạt mã này
              </label>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                disabled={isPending}
                className="flex-1 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-sm font-medium disabled:opacity-50 flex justify-center items-center gap-2"
              >
                {isPending ? (
                  "Đang lưu..."
                ) : (
                  <>
                    <Save className="w-4 h-4" />{" "}
                    {editingItem ? "Cập nhật" : "Tạo mã"}
                  </>
                )}
              </button>
              {editingItem && (
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-3 py-2 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* DANH SÁCH (2 Cột phải) */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-100">
              <tr>
                <th className="px-6 py-3">Mã Code</th>
                <th className="px-6 py-3">Mức giảm</th>
                <th className="px-6 py-3">Thời gian / Lượt dùng</th>
                <th className="px-6 py-3">Trạng thái</th>
                <th className="px-6 py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {coupons.map((coupon) => {
                const isExpired = new Date(coupon.endDate) < new Date();
                const isSoldOut =
                  coupon.usageLimit && coupon.usedCount >= coupon.usageLimit;

                return (
                  <tr
                    key={coupon.id}
                    className={`hover:bg-gray-50 group ${
                      isExpired || isSoldOut || !coupon.isActive
                        ? "opacity-60 bg-gray-50"
                        : ""
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div className="font-bold text-indigo-700 font-mono text-base">
                        {coupon.code}
                      </div>
                      <div className="text-xs text-gray-500">
                        Đơn min:{" "}
                        {new Intl.NumberFormat("vi-VN").format(
                          coupon.minOrderValue
                        )}
                        đ
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium">
                      {coupon.type === "PERCENT" ? (
                        <span className="text-orange-600">
                          Giảm {coupon.value}%
                        </span>
                      ) : (
                        <span className="text-green-600">
                          Giảm{" "}
                          {new Intl.NumberFormat("vi-VN").format(coupon.value)}đ
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs text-gray-600">
                        {format(new Date(coupon.startDate), "dd/MM")} -{" "}
                        {format(new Date(coupon.endDate), "dd/MM/yyyy")}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        Đã dùng: <strong>{coupon.usedCount}</strong> /{" "}
                        {coupon.usageLimit || "∞"}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {!coupon.isActive ? (
                        <span className="inline-flex px-2 py-1 rounded-full text-xs font-medium bg-gray-200 text-gray-600">
                          Đã tắt
                        </span>
                      ) : isExpired ? (
                        <span className="inline-flex px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                          Hết hạn
                        </span>
                      ) : isSoldOut ? (
                        <span className="inline-flex px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                          Hết lượt
                        </span>
                      ) : (
                        <span className="inline-flex px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                          Đang chạy
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleEdit(coupon)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(coupon.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {coupons.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-10 text-center text-gray-400"
                  >
                    Chưa có mã giảm giá nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
