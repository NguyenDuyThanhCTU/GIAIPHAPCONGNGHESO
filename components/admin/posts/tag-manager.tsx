"use client";

import { upsertTag, deleteTag } from "@/actions/tags";
import { useState, useTransition } from "react";
import { Edit, Trash2, Hash, Save, X } from "lucide-react";
import { TagManagerProps } from "@types";

export function TagManager({
  initialTags,
}: {
  initialTags: TagManagerProps[];
}) {
  const [tags, setTags] = useState(initialTags);
  const [editingTag, setEditingTag] = useState<any | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    if (editingTag) formData.append("id", editingTag.id);

    startTransition(async () => {
      const res = await upsertTag(formData);
      if (res.success) {
        window.location.reload();
      } else {
        alert(res.message);
      }
    });
  };

  const handleDelete = (id: string) => {
    if (confirm("Xóa tag này?")) {
      startTransition(async () => {
        await deleteTag(id);
        window.location.reload();
      });
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-20">
      {/* FORM NHẬP LIỆU (Cột trái) */}
      <div className="md:col-span-1">
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm sticky top-6">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            {editingTag ? (
              <>
                <Edit className="w-4 h-4" /> Sửa Tag
              </>
            ) : (
              <>
                <Hash className="w-4 h-4" /> Thêm Tag mới
              </>
            )}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tên thẻ
              </label>
              <input
                name="name"
                defaultValue={editingTag?.name || ""}
                key={editingTag?.id || "new"} // Reset input khi đổi mode
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-indigo-500 outline-none"
                placeholder="VD: Khuyến mãi"
              />
              <p className="text-xs text-gray-500 mt-1">
                Slug sẽ được tạo tự động.
              </p>
            </div>

            <div className="flex gap-2">
              <button
                disabled={isPending}
                className="flex-1 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-sm font-medium disabled:opacity-50"
              >
                {isPending
                  ? "Đang lưu..."
                  : editingTag
                  ? "Cập nhật"
                  : "Thêm mới"}
              </button>
              {editingTag && (
                <button
                  type="button"
                  onClick={() => setEditingTag(null)}
                  className="px-3 py-2 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* DANH SÁCH TAGS (2 Cột phải) */}
      <div className="md:col-span-2">
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-100">
              <tr>
                <th className="px-4 py-3">Tên Tag</th>
                <th className="px-4 py-3">Slug</th>
                <th className="px-4 py-3 text-center">Bài viết</th>
                <th className="px-4 py-3 text-right">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {tags.map((tag) => (
                <tr key={tag.id} className="hover:bg-gray-50 group">
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {tag.name}
                  </td>
                  <td className="px-4 py-3 text-gray-500 font-mono text-xs">
                    {tag.slug}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                      {tag._count?.posts || 0}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => setEditingTag(tag)}
                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(tag.id)}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {tags.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-8 text-center text-gray-400"
                  >
                    Chưa có thẻ nào.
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
