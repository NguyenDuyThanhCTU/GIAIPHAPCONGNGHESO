"use client";

import { useState, useTransition } from "react";
import { saveTestimonial, deleteTestimonial } from "@/actions/testimonials";
import {
  Plus,
  Trash2,
  Edit,
  Star,
  MessageSquareQuote,
  User,
} from "lucide-react";
import { ImageUploader } from "../ui/image-uploader";
import { Modal } from "../ui/modal";
import { TestimonialProps } from "@types";

interface TestimonialManagerProps {
  initialData: TestimonialProps[];
}

export function TestimonialManager({ initialData }: TestimonialManagerProps) {
  const [items, setItems] = useState(initialData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [isPending, startTransition] = useTransition();

  // Mở modal thêm/sửa
  const openModal = (item?: any) => {
    setEditingItem(item || null);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    if (editingItem) formData.append("id", editingItem.id);

    startTransition(async () => {
      const res = await saveTestimonial(formData);
      if (res.success) window.location.reload();
      else alert(res.message);
    });
  };

  const handleDelete = (id: string) => {
    if (confirm("Xóa nhận xét này?")) {
      startTransition(async () => {
        await deleteTestimonial(id);
        window.location.reload();
      });
    }
  };

  // Helper render sao
  const renderStars = (count: number) => {
    return Array(5)
      .fill(0)
      .map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < count ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
          }`}
        />
      ));
  };

  return (
    <div>
      {/* TOOLBAR */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-medium text-gray-900">
          Danh sách ({items.length})
        </h3>
        <button
          onClick={() => openModal()}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700 shadow-sm"
        >
          <Plus className="w-4 h-4" /> Thêm nhận xét
        </button>
      </div>

      {/* GRID VIEW */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-all relative group"
          >
            {/* Header Card */}
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100 flex-shrink-0 border border-gray-200">
                {item.avatar ? (
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <User className="w-6 h-6" />
                  </div>
                )}
              </div>
              <div>
                <h4 className="font-bold text-gray-900">{item.name}</h4>
                <p className="text-xs text-gray-500">
                  {item.role || "Khách hàng"}
                </p>
              </div>
            </div>

            {/* Stars & Content */}
            <div className="flex mb-3">{renderStars(item.rating)}</div>
            <p className="text-sm text-gray-600 line-clamp-3 italic mb-4">
              "{item.content}"
            </p>

            {/* Status Badge */}
            <div className="flex justify-between items-center border-t border-gray-100 pt-3">
              <span
                className={`text-xs px-2 py-1 rounded-full font-medium ${
                  item.isActive
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                {item.isActive ? "Đang hiện" : "Đang ẩn"}
              </span>
              <span className="text-xs text-gray-400">
                Thứ tự: {item.order}
              </span>
            </div>

            {/* Action Buttons (Hover) */}
            <div className="absolute top-4 right-4 flex gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => openModal(item)}
                className="p-2 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 shadow-sm"
              >
                <Edit className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="p-2 bg-red-50 text-red-600 rounded-full hover:bg-red-100 shadow-sm"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {items.length === 0 && (
          <div className="col-span-full py-12 text-center text-gray-400 border-2 border-dashed border-gray-200 rounded-lg">
            <MessageSquareQuote className="w-12 h-12 mx-auto mb-2 opacity-50" />
            Chưa có nhận xét nào.
          </div>
        )}
      </div>

      {/* MODAL FORM */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingItem ? "Sửa nhận xét" : "Thêm nhận xét mới"}
      >
        <form
          onSubmit={handleSave}
          className="space-y-4 max-h-[75vh] overflow-y-auto p-1 text-black"
        >
          {/* Avatar */}
          <ImageUploader
            label="Ảnh đại diện (Avatar)"
            name="avatar"
            defaultValue={editingItem?.avatar}
            description="Nên dùng ảnh vuông (VD: 200x200px)"
          />

          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-gray-700">
                Tên khách hàng
              </label>
              <input
                name="name"
                defaultValue={editingItem?.name}
                required
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-gray-700">
                Chức vụ / Danh hiệu
              </label>
              <input
                name="role"
                defaultValue={editingItem?.role}
                placeholder="VD: Giám đốc..."
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Nội dung nhận xét
            </label>
            <textarea
              name="content"
              rows={4}
              defaultValue={editingItem?.content}
              required
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Đánh giá (Sao)
              </label>
              <select
                name="rating"
                defaultValue={editingItem?.rating || 5}
                className="mt-1 block w-full border border-gray-300 bg-white rounded-md px-3 py-2"
              >
                <option value="5">5 Sao (Tuyệt vời)</option>
                <option value="4">4 Sao (Rất tốt)</option>
                <option value="3">3 Sao (Bình thường)</option>
                <option value="2">2 Sao (Tệ)</option>
                <option value="1">1 Sao (Rất tệ)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Thứ tự hiển thị
              </label>
              <input
                type="number"
                name="order"
                defaultValue={editingItem?.order || 0}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 mt-2">
            <input
              type="checkbox"
              id="isActive"
              name="isActive"
              value="true"
              defaultChecked={editingItem?.isActive !== false}
              className="h-4 w-4 text-indigo-600 rounded"
            />
            <label htmlFor="isActive" className="text-sm text-gray-700">
              Hiển thị công khai trên website
            </label>
          </div>

          <div className="flex justify-end pt-4">
            <button
              disabled={isPending}
              className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
            >
              Lưu lại
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
