"use client";

import {
  upsertAttribute,
  deleteAttribute,
  upsertAttributeValue,
  deleteAttributeValue,
} from "@/actions/attributes";
import { useState, useTransition } from "react";
import { Edit, Trash2, Layers, Plus, Save, X, Settings2 } from "lucide-react";
import { AttributesProps } from "@types";

interface AttributeManagerProps {
  initialAttributes: AttributesProps[];
}

export function AttributeManager({ initialAttributes }: AttributeManagerProps) {
  const [attributes, setAttributes] = useState(initialAttributes);
  const [selectedAttr, setSelectedAttr] = useState<any>(
    initialAttributes[0] || null
  ); // Mặc định chọn cái đầu tiên
  const [isPending, startTransition] = useTransition();

  // State cho Form edit Cha
  const [editAttr, setEditAttr] = useState<any | null>(null);

  // State cho Form edit Con
  const [editValue, setEditValue] = useState<any | null>(null);

  // --- HÀNH ĐỘNG CỦA CHA (ATTRIBUTE) ---
  const handleAttrSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    if (editAttr) formData.append("id", editAttr.id);

    startTransition(async () => {
      const res = await upsertAttribute(formData);
      if (res.success) window.location.reload();
      else alert(res.message);
    });
  };

  const handleDeleteAttr = (id: string) => {
    if (confirm("Xóa nhóm này sẽ xóa tất cả giá trị bên trong. Tiếp tục?")) {
      startTransition(async () => {
        const res = await deleteAttribute(id);
        if (res.success) window.location.reload();
      });
    }
  };

  // --- HÀNH ĐỘNG CỦA CON (VALUES) ---
  const handleValueSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.append("attributeId", selectedAttr.id);
    if (editValue) formData.append("id", editValue.id);

    startTransition(async () => {
      const res = await upsertAttributeValue(formData);
      if (res.success) window.location.reload();
      else alert(res.message);
    });
  };

  const handleDeleteValue = (id: string) => {
    if (confirm("Xóa giá trị này?")) {
      startTransition(async () => {
        const res = await deleteAttributeValue(id);
        if (res.success) window.location.reload();
      });
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-20">
      {/* CỘT TRÁI: DANH SÁCH NHÓM THUỘC TÍNH (4/12) */}
      <div className="md:col-span-4 space-y-4">
        {/* Form thêm nhanh Attribute */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4" /> Nhóm thuộc tính
          </h3>
          <form onSubmit={handleAttrSubmit} className="flex gap-2">
            <input
              name="name"
              placeholder="Tên (VD: Màu sắc)"
              required
              defaultValue={editAttr?.name || ""}
              key={editAttr ? editAttr.id : "new-attr"}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-indigo-500"
            />
            <input
              type="hidden"
              name="code"
              defaultValue={editAttr?.code || ""}
            />
            <button
              disabled={isPending}
              className="p-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
            >
              {editAttr ? (
                <Save className="w-4 h-4" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
            </button>
            {editAttr && (
              <button
                type="button"
                onClick={() => setEditAttr(null)}
                className="p-2 bg-gray-100 text-gray-600 rounded-md"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </form>
        </div>

        {/* List Attribute */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <ul className="divide-y divide-gray-100">
            {attributes.map((attr) => (
              <li
                key={attr.id}
                onClick={() => {
                  setSelectedAttr(attr);
                  setEditAttr(null);
                }}
                className={`px-4 py-3 cursor-pointer hover:bg-gray-50 flex items-center justify-between group transition-colors ${
                  selectedAttr?.id === attr.id
                    ? "bg-indigo-50 border-l-4 border-indigo-500"
                    : ""
                }`}
              >
                <div>
                  <div
                    className={`font-medium ${
                      selectedAttr?.id === attr.id
                        ? "text-indigo-700"
                        : "text-gray-900"
                    }`}
                  >
                    {attr.name}
                  </div>
                  <div className="text-xs text-gray-500 font-mono">
                    {attr.code}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                    {attr.values.length}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditAttr(attr);
                    }}
                    className="p-1.5 text-blue-600 hover:bg-blue-100 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Edit className="w-3 h-3" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteAttr(attr.id);
                    }}
                    className="p-1.5 text-red-600 hover:bg-red-100 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* CỘT PHẢI: CHI TIẾT GIÁ TRỊ (8/12) */}
      <div className="md:col-span-8">
        {selectedAttr ? (
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm min-h-[400px]">
            {/* Header */}
            <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-gray-900">
                  Giá trị của: {selectedAttr.name}
                </h3>
                <p className="text-sm text-gray-500">
                  Quản lý các lựa chọn cho thuộc tính này.
                </p>
              </div>
            </div>

            {/* Form thêm Value */}
            <div className="p-6 border-b border-gray-100 bg-white">
              <form
                onSubmit={handleValueSubmit}
                className="flex gap-4 items-end"
              >
                <div className="flex-1">
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Tên giá trị (VD: Đỏ, XL)
                  </label>
                  <input
                    name="value"
                    required
                    defaultValue={editValue?.value || ""}
                    key={editValue ? editValue.id : "new-val"}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                {/* Nếu là Màu sắc thì hiện thêm ô chọn mã màu */}
                {(selectedAttr.code.includes("color") ||
                  selectedAttr.code.includes("mau")) && (
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Mã màu (Hex)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        name="valueCode"
                        defaultValue={editValue?.valueCode || "#000000"}
                        className="w-10 h-9 p-0.5 border border-gray-300 rounded cursor-pointer"
                      />
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    disabled={isPending}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-sm font-medium"
                  >
                    {editValue ? "Cập nhật" : "Thêm mới"}
                  </button>
                  {editValue && (
                    <button
                      type="button"
                      onClick={() => setEditValue(null)}
                      className="px-3 py-2 bg-gray-100 text-gray-600 rounded-md"
                    >
                      Hủy
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Table List Values */}
            <div className="p-0">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-600 font-medium">
                  <tr>
                    <th className="px-6 py-3">Giá trị hiển thị</th>
                    <th className="px-6 py-3">Mã (nếu có)</th>
                    <th className="px-6 py-3 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {selectedAttr.values.map((val: any) => (
                    <tr key={val.id} className="hover:bg-gray-50 group">
                      <td className="px-6 py-3 font-medium text-gray-900">
                        {val.value}
                      </td>
                      <td className="px-6 py-3">
                        {val.valueCode ? (
                          <div className="flex items-center gap-2">
                            <span
                              className="w-6 h-6 rounded-full border border-gray-200 shadow-sm"
                              style={{ backgroundColor: val.valueCode }}
                            ></span>
                            <span className="text-xs text-gray-500 font-mono">
                              {val.valueCode}
                            </span>
                          </div>
                        ) : (
                          <span className="text-gray-400 text-xs">-</span>
                        )}
                      </td>
                      <td className="px-6 py-3 text-right">
                        <div className="flex justify-end gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => setEditValue(val)}
                            className="text-blue-600 hover:underline text-xs mr-2"
                          >
                            Sửa
                          </button>
                          <button
                            onClick={() => handleDeleteValue(val.id)}
                            className="text-red-600 hover:underline text-xs"
                          >
                            Xóa
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {selectedAttr.values.length === 0 && (
                    <tr>
                      <td
                        colSpan={3}
                        className="px-6 py-10 text-center text-gray-400"
                      >
                        Chưa có giá trị nào.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          // Empty State
          <div className="h-full flex flex-col items-center justify-center text-gray-400 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200 p-10 min-h-[400px]">
            <Settings2 className="w-12 h-12 mb-3 text-gray-300" />
            <p>Chọn một nhóm thuộc tính bên trái để quản lý.</p>
          </div>
        )}
      </div>
    </div>
  );
}
