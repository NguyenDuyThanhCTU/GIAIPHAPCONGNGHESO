"use client";

import { useState, useTransition } from "react";
import {
  createMenu,
  deleteMenu,
  deleteMenuItem,
  getMenuItems,
  saveMenuItem,
} from "@/actions/menus";
import {
  Plus,
  Trash2,
  Edit,
  Save,
  FolderTree,
  ExternalLink,
  CornerDownRight,
  MoreHorizontal,
} from "lucide-react";
import { Modal } from "../ui/modal";
import { MenuProps } from "@types";

interface MenuManagerProps {
  initialMenus: MenuProps[];
}

export function MenuManager({ initialMenus }: MenuManagerProps) {
  const [menus, setMenus] = useState(initialMenus);
  const [selectedMenuId, setSelectedMenuId] = useState<string | null>(
    initialMenus[0]?.id || null
  );
  const [menuItems, setMenuItems] = useState<any[]>([]);

  // State UI
  const [isPending, startTransition] = useTransition();
  const [isMenuModalOpen, setIsMenuModalOpen] = useState(false);
  const [isItemModalOpen, setIsItemModalOpen] = useState(false);

  // State Editing
  const [editingItem, setEditingItem] = useState<any | null>(null);

  // Load items khi chọn menu
  const fetchItems = async (menuId: string) => {
    setSelectedMenuId(menuId);
    const items = await getMenuItems(menuId);
    setMenuItems(items);
  };

  // --- XỬ LÝ MENU (CỘT TRÁI) ---
  const handleCreateMenu = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const res = await createMenu(formData);
      if (res.success) {
        window.location.reload(); // Reload đơn giản để cập nhật list menu
      } else {
        alert(res.message);
      }
    });
  };

  const handleDeleteMenu = (id: string) => {
    if (confirm("Xóa menu này sẽ xóa toàn bộ link bên trong?")) {
      startTransition(async () => {
        await deleteMenu(id);
        window.location.reload();
      });
    }
  };

  // --- XỬ LÝ MENU ITEM (CỘT PHẢI) ---
  const openItemModal = (item?: any) => {
    setEditingItem(item || null);
    setIsItemModalOpen(true);
  };

  const handleSaveItem = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedMenuId) return;

    const formData = new FormData(e.currentTarget);
    formData.append("menuId", selectedMenuId);
    if (editingItem) formData.append("id", editingItem.id);

    startTransition(async () => {
      await saveMenuItem(formData);
      setIsItemModalOpen(false);
      fetchItems(selectedMenuId); // Reload items
    });
  };

  const handleDeleteItem = (id: string) => {
    if (confirm("Xóa liên kết này?")) {
      startTransition(async () => {
        await deleteMenuItem(id);
        if (selectedMenuId) fetchItems(selectedMenuId);
      });
    }
  };

  // Helper: Xây dựng cây để hiển thị (Flat list -> Tree visual)
  // Trong component này ta hiển thị flat list nhưng thụt đầu dòng dựa trên parentId
  // Sắp xếp: Root items trước, sau đó là children của nó
  const renderSortedItems = () => {
    const roots = menuItems.filter((i) => !i.parentId);
    const renderNode = (item: any, level: number) => {
      const children = menuItems.filter((i) => i.parentId === item.id);
      return (
        <div key={item.id}>
          <div className="flex items-center gap-2 p-3 bg-white border border-gray-200 mb-2 rounded-md hover:shadow-sm transition-all group">
            {/* Indent spacing */}
            <div style={{ width: level * 30 }} className="flex justify-end">
              {level > 0 && (
                <CornerDownRight className="w-4 h-4 text-gray-400 mr-2" />
              )}
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2 font-medium text-gray-800">
                {item.title}
                {item.target === "_blank" && (
                  <ExternalLink className="w-3 h-3 text-gray-400" />
                )}
              </div>
              <div className="text-xs text-gray-500 truncate max-w-xs">
                {item.url}
              </div>
            </div>

            <div className="flex items-center gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
              <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded">
                Thứ tự: {item.order}
              </span>
              <button
                onClick={() => openItemModal(item)}
                className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"
              >
                <Edit className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDeleteItem(item.id)}
                className="p-1.5 text-red-600 hover:bg-red-50 rounded"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
          {children.map((child) => renderNode(child, level + 1))}
        </div>
      );
    };
    return roots.map((root) => renderNode(root, 0));
  };

  // Load items lần đầu nếu có menu
  useState(() => {
    if (selectedMenuId) fetchItems(selectedMenuId);
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
      {/* CỘT TRÁI: DANH SÁCH MENU */}
      <div className="md:col-span-1 space-y-4">
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-900">Vị trí Menu</h3>
            <button
              onClick={() => setIsMenuModalOpen(true)}
              className="p-1 text-indigo-600 hover:bg-indigo-50 rounded"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
          <div className="space-y-1">
            {menus.map((menu) => (
              <div
                key={menu.id}
                onClick={() => fetchItems(menu.id)}
                className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer text-sm ${
                  selectedMenuId === menu.id
                    ? "bg-indigo-50 text-indigo-700 font-medium"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <span className="truncate">{menu.title}</span>
                {selectedMenuId === menu.id && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteMenu(menu.id);
                    }}
                    className="text-red-400 hover:text-red-600"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))}
            {menus.length === 0 && (
              <p className="text-xs text-gray-400 italic">Chưa có menu nào.</p>
            )}
          </div>
        </div>
        <div className="text-xs text-gray-500 px-2">
          * Gợi ý: Tạo các vị trí như "Header Main", "Footer Col 1", "Footer Col
          2".
        </div>
      </div>

      {/* CỘT PHẢI: EDITOR */}
      <div className="md:col-span-3">
        {selectedMenuId ? (
          <div className="bg-gray-50 rounded-lg border border-gray-200 p-6 min-h-[500px]">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {menus.find((m) => m.id === selectedMenuId)?.title}
                </h2>
                <p className="text-sm text-gray-500">
                  Quản lý các liên kết trong menu này.
                </p>
              </div>
              <button
                onClick={() => openItemModal()}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 shadow-sm"
              >
                <Plus className="w-4 h-4" /> Thêm liên kết
              </button>
            </div>

            {/* LIST ITEMS */}
            <div>
              {menuItems.length > 0 ? (
                renderSortedItems()
              ) : (
                <div className="text-center py-10 text-gray-400 border-2 border-dashed border-gray-300 rounded-lg">
                  Chưa có liên kết nào. Hãy thêm mới!
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="h-64 flex items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 rounded-lg">
            Chọn một menu bên trái để chỉnh sửa.
          </div>
        )}
      </div>

      {/* MODAL 1: TẠO MENU */}
      <Modal
        isOpen={isMenuModalOpen}
        onClose={() => setIsMenuModalOpen(false)}
        title="Tạo vị trí Menu mới"
      >
        <form onSubmit={handleCreateMenu} className="space-y-4 text-black">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Tên Menu
            </label>
            <input
              name="title"
              placeholder="VD: Menu Chính"
              required
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Mã (Slug)
            </label>
            <input
              name="slug"
              placeholder="VD: header-main"
              required
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            />
            <p className="text-xs text-gray-500 mt-1">
              Dùng để lập trình viên gọi hiển thị (không dấu, viết liền).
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

      {/* MODAL 2: TẠO/SỬA ITEM */}
      <Modal
        isOpen={isItemModalOpen}
        onClose={() => setIsItemModalOpen(false)}
        title={editingItem ? "Sửa liên kết" : "Thêm liên kết mới"}
      >
        <form onSubmit={handleSaveItem} className="space-y-4 text-black">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Tiêu đề hiển thị
            </label>
            <input
              name="title"
              defaultValue={editingItem?.title}
              required
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Đường dẫn (URL)
            </label>
            <input
              name="url"
              defaultValue={editingItem?.url}
              required
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            />
            <p className="text-xs text-gray-500 mt-1">
              VD: <code>/gioi-thieu</code> hoặc <code>https://google.com</code>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Menu cha (Cấp trên)
              </label>
              <select
                name="parentId"
                defaultValue={editingItem?.parentId || ""}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 bg-white"
              >
                <option value="">-- Không (Là mục gốc) --</option>
                {menuItems
                  .filter((i) => i.id !== editingItem?.id) // Không hiển thị chính mình
                  .map((i) => (
                    <option key={i.id} value={i.id}>
                      {i.title}
                    </option>
                  ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Thứ tự sắp xếp
              </label>
              <input
                type="number"
                name="order"
                defaultValue={editingItem?.order || 0}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>
          </div>

          <div>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="target"
                value="_blank"
                defaultChecked={editingItem?.target === "_blank"}
                className="rounded border-gray-300 text-indigo-600"
              />
              <span className="text-sm text-gray-700">
                Mở trong tab mới (_blank)
              </span>
            </label>
          </div>

          <div className="flex justify-end pt-2">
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
