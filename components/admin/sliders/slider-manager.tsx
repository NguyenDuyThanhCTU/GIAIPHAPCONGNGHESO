"use client";

import { useState, useTransition } from "react";
import {
  createSlider,
  deleteSlider,
  deleteSliderItem,
  getSliderItems,
  saveSliderItem,
} from "@/actions/sliders";
import { Plus, Trash2, Edit, Images, Smartphone, Monitor } from "lucide-react";
import { Modal } from "../ui/modal";
import { ImageUploader } from "../ui/image-uploader";
import { SliderProps } from "@types";

interface SliderManagerProps {
  initialSliders: SliderProps[];
}

export function SliderManager({ initialSliders }: SliderManagerProps) {
  const [sliders, setSliders] = useState(initialSliders);
  const [selectedSliderId, setSelectedSliderId] = useState<string | null>(
    initialSliders[0]?.id || null
  );
  const [items, setItems] = useState<any[]>([]);

  const [isPending, startTransition] = useTransition();
  const [isSliderModalOpen, setIsSliderModalOpen] = useState(false);
  const [isItemModalOpen, setIsItemModalOpen] = useState(false);

  const [editingItem, setEditingItem] = useState<any | null>(null);

  // Load items khi chọn slider
  const fetchItems = async (sliderId: string) => {
    setSelectedSliderId(sliderId);
    const data = await getSliderItems(sliderId);
    setItems(data);
  };

  // --- HANDLE SLIDER ---
  const handleCreateSlider = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const res = await createSlider(formData);
      if (res.success) window.location.reload();
      else alert(res.message);
    });
  };

  const handleDeleteSlider = (id: string) => {
    if (confirm("Xóa slider này sẽ xóa toàn bộ ảnh bên trong?")) {
      startTransition(async () => {
        await deleteSlider(id);
        window.location.reload();
      });
    }
  };

  // --- HANDLE ITEM ---
  const openItemModal = (item?: any) => {
    setEditingItem(item || null);
    setIsItemModalOpen(true);
  };

  const handleSaveItem = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedSliderId) return;

    const formData = new FormData(e.currentTarget);
    formData.append("sliderId", selectedSliderId);
    if (editingItem) formData.append("id", editingItem.id);

    startTransition(async () => {
      await saveSliderItem(formData);
      setIsItemModalOpen(false);
      fetchItems(selectedSliderId);
    });
  };

  const handleDeleteItem = (id: string) => {
    if (confirm("Xóa banner này?")) {
      startTransition(async () => {
        await deleteSliderItem(id);
        if (selectedSliderId) fetchItems(selectedSliderId);
      });
    }
  };

  // Load items lần đầu
  useState(() => {
    if (selectedSliderId) fetchItems(selectedSliderId);
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
      {/* CỘT TRÁI: DANH SÁCH SLIDER */}
      <div className="md:col-span-1 space-y-4">
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-900">Vị trí Slider</h3>
            <button
              onClick={() => setIsSliderModalOpen(true)}
              className="p-1 text-indigo-600 hover:bg-indigo-50 rounded"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
          <div className="space-y-1">
            {sliders.map((s) => (
              <div
                key={s.id}
                onClick={() => fetchItems(s.id)}
                className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer text-sm ${
                  selectedSliderId === s.id
                    ? "bg-indigo-50 text-indigo-700 font-medium"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <div>
                  <span className="block">{s.title}</span>
                  <span className="text-xs text-gray-400 font-mono">
                    {s.code}
                  </span>
                </div>
                {selectedSliderId === s.id && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteSlider(s.id);
                    }}
                    className="text-red-400 hover:text-red-600"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))}
            {sliders.length === 0 && (
              <p className="text-xs text-gray-400 italic">
                Chưa có slider nào.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* CỘT PHẢI: ITEM LIST */}
      <div className="md:col-span-3">
        {selectedSliderId ? (
          <div className="bg-white rounded-lg border border-gray-200 p-6 min-h-[500px]">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {sliders.find((s) => s.id === selectedSliderId)?.title}
                </h2>
                <p className="text-sm text-gray-500">
                  Quản lý các banner/slide trong vị trí này.
                </p>
              </div>
              <button
                onClick={() => openItemModal()}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 shadow-sm"
              >
                <Plus className="w-4 h-4" /> Thêm Banner
              </button>
            </div>

            {/* GRID ITEMS */}
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all bg-gray-50 group"
                >
                  {/* Ảnh Preview */}
                  <div className="relative w-32 h-20 bg-gray-200 rounded overflow-hidden flex-shrink-0 border border-gray-300">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-xs text-gray-400">
                        No Image
                      </div>
                    )}
                    {item.mobileImage && (
                      <div
                        className="absolute bottom-1 right-1 bg-black/50 text-white p-0.5 rounded"
                        title="Có ảnh mobile"
                      >
                        <Smartphone className="w-3 h-3" />
                      </div>
                    )}
                  </div>

                  {/* Thông tin */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-medium text-gray-900">
                        {item.title || "Không có tiêu đề"}
                      </h4>
                      <div className="flex items-center gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => openItemModal(item)}
                          className="p-1.5 text-blue-600 hover:bg-blue-100 rounded"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteItem(item.id)}
                          className="p-1.5 text-red-600 hover:bg-red-100 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 line-clamp-1">
                      {item.description || "Chưa có mô tả"}
                    </p>
                    <div className="mt-2 flex items-center gap-4 text-xs text-gray-400">
                      <span className="bg-white border px-2 py-0.5 rounded">
                        Thứ tự: {item.order}
                      </span>
                      {item.link && (
                        <span className="truncate max-w-[200px]">
                          Link: {item.link}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {items.length === 0 && (
                <div className="text-center py-12 text-gray-400 border-2 border-dashed border-gray-200 rounded-lg">
                  Chưa có banner nào. Hãy thêm mới!
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="h-64 flex items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 rounded-lg">
            Chọn một vị trí slider bên trái để chỉnh sửa.
          </div>
        )}
      </div>

      {/* MODAL 1: TẠO SLIDER */}
      <Modal
        isOpen={isSliderModalOpen}
        onClose={() => setIsSliderModalOpen(false)}
        title="Tạo vị trí Slider mới"
      >
        <form onSubmit={handleCreateSlider} className="space-y-4 text-black">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Tên Slider
            </label>
            <input
              name="title"
              placeholder="VD: Banner Trang chủ"
              required
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Mã (Code)
            </label>
            <input
              name="code"
              placeholder="VD: home-hero"
              required
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            />
            <p className="text-xs text-gray-500 mt-1">
              Mã định danh duy nhất (không dấu, viết liền).
            </p>
          </div>
          <div className="flex justify-end pt-2">
            <button
              disabled={isPending}
              className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
            >
              Tạo mới
            </button>
          </div>
        </form>
      </Modal>

      {/* MODAL 2: TẠO/SỬA ITEM (BANNER) */}
      <Modal
        isOpen={isItemModalOpen}
        onClose={() => setIsItemModalOpen(false)}
        title={editingItem ? "Sửa Banner" : "Thêm Banner mới"}
      >
        <form
          onSubmit={handleSaveItem}
          className="space-y-4 max-h-[70vh] overflow-y-auto p-1 text-black"
        >
          {/* Ảnh Desktop */}
          <ImageUploader
            label="Hình ảnh (Desktop)"
            name="image"
            defaultValue={editingItem?.image}
            description="Kích thước khuyên dùng: 1920x600px (tùy vị trí)."
          />

          {/* Ảnh Mobile (Optional) */}
          <div className="border-t border-gray-100 pt-4 mt-4">
            <div className="flex items-center gap-2 mb-2">
              <Smartphone className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">
                Hình ảnh Mobile (Tùy chọn)
              </span>
            </div>
            <ImageUploader
              label=""
              name="mobileImage"
              defaultValue={editingItem?.mobileImage}
              description="Nên dùng ảnh dọc hoặc vuông (VD: 800x800px) để hiển thị tốt trên điện thoại."
            />
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700">
                Tiêu đề (Alt Text)
              </label>
              <input
                name="title"
                defaultValue={editingItem?.title}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700">
                Đường dẫn khi click (Link)
              </label>
              <input
                name="link"
                defaultValue={editingItem?.link}
                placeholder="/san-pham/..."
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700">
                Mô tả ngắn
              </label>
              <textarea
                name="description"
                rows={2}
                defaultValue={editingItem?.description}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Thứ tự
              </label>
              <input
                type="number"
                name="order"
                defaultValue={editingItem?.order || 0}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>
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
