"use client";

import { upsertBrand, deleteBrand } from "@/actions/brands";
import { useState, useTransition } from "react";
import { Edit, Trash2, ShieldCheck, Save, X, Search } from "lucide-react";
import slugify from "slugify";
import { ImageUploader } from "../ui/image-uploader";
import { BrandsProps } from "@types";

export function BrandManager({ initialData }: { initialData: BrandsProps[] }) {
  const [brands, setBrands] = useState(initialData);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [isPending, startTransition] = useTransition();

  // State Form
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [desc, setDesc] = useState("");
  const [image, setImage] = useState("");

  const handleEdit = (item: any) => {
    setEditingItem(item);
    setName(item.name);
    setSlug(item.slug);
    setDesc(item.description || "");
    setImage(item.image || "");
  };

  const handleCancel = () => {
    setEditingItem(null);
    setName("");
    setSlug("");
    setDesc("");
    setImage("");
  };

  // Auto-slug
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setName(val);
    if (!editingItem) {
      setSlug(slugify(val, { lower: true, locale: "vi" }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    if (editingItem) formData.append("id", editingItem.id);
    // ImageUploader tự động update input hidden có name="image" nên không cần append thủ công nếu dùng đúng component

    startTransition(async () => {
      const res = await upsertBrand(formData);
      if (res.success) window.location.reload();
      else alert(res.message);
    });
  };

  const handleDelete = (id: string) => {
    if (confirm("Bạn có chắc muốn xóa thương hiệu này?")) {
      startTransition(async () => {
        const res = await deleteBrand(id);
        if (res.success) window.location.reload();
        else alert(res.message);
      });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-20">
      {/* CỘT TRÁI: FORM */}
      <div className="lg:col-span-1">
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm sticky top-6">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            {editingItem ? (
              <>
                <Edit className="w-4 h-4" /> Sửa Thương hiệu
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" /> Thêm Thương hiệu
              </>
            )}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Logo Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Logo thương hiệu
              </label>
              <ImageUploader
                name="image"
                defaultValue={image}
                label="Tải logo"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tên thương hiệu
              </label>
              <input
                name="name"
                value={name}
                onChange={handleNameChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-indigo-500 outline-none"
                placeholder="VD: Nike, Adidas..."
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

      {/* CỘT PHẢI: DANH SÁCH */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-100">
              <tr>
                <th className="px-6 py-3 w-20">Logo</th>
                <th className="px-6 py-3">Thông tin</th>
                <th className="px-6 py-3 text-center">Sản phẩm</th>
                <th className="px-6 py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {brands.map((brand) => (
                <tr key={brand.id} className="hover:bg-gray-50 group">
                  <td className="px-6 py-3">
                    <div className="w-12 h-12 rounded border border-gray-200 p-1 bg-white flex items-center justify-center overflow-hidden">
                      {brand.image ? (
                        <img
                          src={brand.image}
                          alt={brand.name}
                          className="max-w-full max-h-full object-contain"
                        />
                      ) : (
                        <ShieldCheck className="w-6 h-6 text-gray-300" />
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <div className="font-medium text-gray-900">
                      {brand.name}
                    </div>
                    <div className="text-xs text-gray-500 font-mono mt-0.5">
                      {brand.slug}
                    </div>
                  </td>
                  <td className="px-6 py-3 text-center">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                      {brand._count?.products || 0}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-right">
                    <div className="flex justify-end gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleEdit(brand)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(brand.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {brands.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-10 text-center text-gray-400"
                  >
                    Chưa có thương hiệu nào.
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
