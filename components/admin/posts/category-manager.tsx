"use client";

import { upsertCategory, deleteCategory } from "@/actions/categories";
import { useState, useTransition } from "react";
import { Edit, Trash2, FolderOpen, X, Save, Layers } from "lucide-react";
import slugify from "slugify";
import { CategoryManagerProps } from "@types";

export function CategoryManager({
  initialData,
}: {
  initialData: CategoryManagerProps[];
}) {
  const [categories, setCategories] = useState(initialData);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [isPending, startTransition] = useTransition();

  // State local cho form để xử lý auto-slug
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [desc, setDesc] = useState("");

  // Khi chọn sửa
  const handleEdit = (item: any) => {
    setEditingItem(item);
    setTitle(item.title);
    setSlug(item.slug);
    setDesc(item.description || "");
  };

  // Khi hủy sửa
  const handleCancel = () => {
    setEditingItem(null);
    setTitle("");
    setSlug("");
    setDesc("");
  };

  // Tự động tạo slug khi nhập title (chỉ khi tạo mới)
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTitle(val);
    if (!editingItem) {
      setSlug(slugify(val, { lower: true, locale: "vi" }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    if (editingItem) formData.append("id", editingItem.id);

    startTransition(async () => {
      const res = await upsertCategory(formData);
      if (res.success) {
        window.location.reload();
      } else {
        alert(res.message);
      }
    });
  };

  const handleDelete = (id: string) => {
    if (confirm("Bạn có chắc chắn muốn xóa chuyên mục này?")) {
      startTransition(async () => {
        const res = await deleteCategory(id);
        if (res.success) window.location.reload();
        else alert(res.message);
      });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-20">
      {/* FORM (Cột trái) */}
      <div className="lg:col-span-1">
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm sticky top-6">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            {editingItem ? (
              <>
                <Edit className="w-4 h-4" /> Sửa Chuyên mục
              </>
            ) : (
              <>
                <Layers className="w-4 h-4" /> Thêm Chuyên mục
              </>
            )}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tên chuyên mục
              </label>
              <input
                name="title"
                value={title}
                onChange={handleTitleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-indigo-500 outline-none"
                placeholder="VD: Tin tức thị trường"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Đường dẫn (Slug)
              </label>
              <input
                name="slug"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                required
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md text-sm font-mono text-gray-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mô tả ngắn
              </label>
              <textarea
                name="description"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-indigo-500 outline-none text-sm"
                placeholder="Mô tả nội dung của chuyên mục này..."
              />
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
                    {editingItem ? "Cập nhật" : "Thêm mới"}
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
                <th className="px-6 py-3">Thông tin chuyên mục</th>
                <th className="px-6 py-3 text-center w-32">Bài viết</th>
                <th className="px-6 py-3 text-right w-24">Xử lý</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-gray-50 group">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{cat.title}</div>
                    <div className="text-xs text-gray-500 font-mono mt-0.5 mb-1">
                      {cat.slug}
                    </div>
                    {cat.description && (
                      <p className="text-xs text-gray-400 line-clamp-1">
                        {cat.description}
                      </p>
                    )}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        cat._count.posts > 0
                          ? "bg-indigo-100 text-indigo-800"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {cat._count.posts} bài
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleEdit(cat)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                        title="Sửa"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(cat.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded"
                        title="Xóa"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {categories.length === 0 && (
                <tr>
                  <td
                    colSpan={3}
                    className="px-6 py-10 text-center text-gray-400"
                  >
                    Chưa có chuyên mục nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 p-4 bg-blue-50 text-blue-800 text-sm rounded-lg flex gap-3 items-start border border-blue-100">
          <FolderOpen className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold">Ghi chú:</h4>
            <p className="opacity-90">
              - Chuyên mục giúp phân loại bài viết để người đọc dễ tìm kiếm.
              <br />- Bạn không thể xóa chuyên mục nếu đang có bài viết thuộc về
              nó (để tránh lỗi dữ liệu). Hãy chuyển bài viết sang chuyên mục
              khác trước khi xóa.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
