"use client";

import {
  upsertProductCategory,
  deleteProductCategory,
} from "@/actions/product-categories";
import { useState, useTransition } from "react";
import { Edit, Trash2, LayoutGrid, Save, X } from "lucide-react";
import slugify from "slugify";
import { ImageUploader } from "../ui/image-uploader";
import { ProductCategoryProps } from "@types";

interface CategoryManagerProps {
  initialData: ProductCategoryProps[];
}

export function ProductCategoryManager({ initialData }: CategoryManagerProps) {
  const [categories, setCategories] = useState(initialData);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [isPending, startTransition] = useTransition();

  // State Form
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [desc, setDesc] = useState("");
  const [image, setImage] = useState("");

  const handleEdit = (item: any) => {
    setEditingItem(item);
    setTitle(item.title);
    setSlug(item.slug);
    setDesc(item.description || "");
    setImage(item.image || "");
  };

  const handleCancel = () => {
    setEditingItem(null);
    setTitle("");
    setSlug("");
    setDesc("");
    setImage("");
  };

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
      const res = await upsertProductCategory(formData);
      if (res.success) window.location.reload();
      else alert(res.message);
    });
  };

  const handleDelete = (id: string) => {
    if (confirm("Bạn có chắc muốn xóa danh mục này?")) {
      startTransition(async () => {
        const res = await deleteProductCategory(id);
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
                <Edit className="w-4 h-4" /> Sửa Danh mục
              </>
            ) : (
              <>
                <LayoutGrid className="w-4 h-4" /> Thêm Danh mục
              </>
            )}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Upload Ảnh danh mục */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ảnh đại diện
              </label>
              <ImageUploader
                name="image"
                defaultValue={image}
                label="Tải ảnh"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tên danh mục
              </label>
              <input
                name="title"
                value={title}
                onChange={handleTitleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-indigo-500 outline-none"
                placeholder="VD: Điện thoại, Laptop..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Slug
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
                Mô tả
              </label>
              <textarea
                name="description"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-indigo-500 outline-none text-sm"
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
                <th className="px-6 py-3 w-20">Ảnh</th>
                <th className="px-6 py-3">Thông tin danh mục</th>
                <th className="px-6 py-3 text-center">Sản phẩm</th>
                <th className="px-6 py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-gray-50 group">
                  <td className="px-6 py-3">
                    <div className="w-12 h-12 rounded border border-gray-200 p-0.5 bg-white overflow-hidden flex items-center justify-center">
                      {cat.image ? (
                        <img
                          src={cat.image}
                          alt={cat.title}
                          className="w-full h-full object-cover rounded-sm"
                        />
                      ) : (
                        <LayoutGrid className="w-6 h-6 text-gray-300" />
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <div className="font-medium text-gray-900">{cat.title}</div>
                    <div className="text-xs text-gray-500 font-mono mt-0.5">
                      {cat.slug}
                    </div>
                  </td>
                  <td className="px-6 py-3 text-center">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700">
                      {cat._count?.products || 0}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-right">
                    <div className="flex justify-end gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleEdit(cat)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(cat.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded"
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
                    colSpan={4}
                    className="px-6 py-10 text-center text-gray-400"
                  >
                    Chưa có danh mục nào.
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
