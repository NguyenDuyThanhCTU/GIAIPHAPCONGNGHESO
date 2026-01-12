"use client";

import { createProduct, updateProduct } from "@/actions/products"; // Import updateProduct
import dynamic from "next/dynamic";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Save, Trash2, ArrowLeft } from "lucide-react";
import slugify from "slugify";
import { ImageUploader } from "../ui/image-uploader";
import { MultiImageUploader } from "./multi-image-uploader";
import {
  AttributesProps,
  BrandProps,
  ProductCategoryProps,
  ProductProps,
} from "@types";

const CKEditorInput = dynamic(
  () => import("@/components/admin/ui/ckeditor-input"),
  { ssr: false }
);

interface Props {
  categories: ProductCategoryProps[];
  brands: BrandProps[];
  attributes: AttributesProps[];
  initialData?: ProductProps; // Thêm prop này
}

export function ProductForm({
  categories,
  brands,
  attributes,
  initialData,
}: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [activeTab, setActiveTab] = useState("general");

  // --- KHỞI TẠO STATE TỪ INITIAL DATA ---
  const [name, setName] = useState(initialData?.name || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [desc, setDesc] = useState(initialData?.description || "");

  // Parse Gallery JSON
  const initialGallery = initialData?.gallery
    ? JSON.parse(initialData.gallery)
    : [];

  // Parse Selected Attributes JSON
  const [selectedAttrs, setSelectedAttrs] = useState<Record<string, string[]>>(
    () => {
      if (initialData?.selectedAttributes) {
        // Logic phục hồi: Chúng ta cần map ngược lại từ variants để biết attribute nào đã chọn
        // Tuy nhiên để đơn giản, ta có thể lưu selectedAttributes vào DB (như đã làm ở bước trước)
        try {
          // Nếu trong DB bạn lưu mảng ["Màu", "Size"] thì state này chỉ là mảng key.
          // Nhưng state selectedAttrs của ta là { "Màu": ["Đỏ", "Xanh"] }.
          // => Ta cần duyệt qua variants cũ để build lại state này.
          if (initialData.variants && initialData.variants.length > 0) {
            const attrs: Record<string, Set<string>> = {};
            initialData.variants.forEach((v: any) => {
              const options = JSON.parse(v.options);
              Object.keys(options).forEach((key) => {
                if (!attrs[key]) attrs[key] = new Set();
                attrs[key].add(options[key]);
              });
            });

            // Convert Set to Array
            const result: Record<string, string[]> = {};
            Object.keys(attrs).forEach((key) => {
              result[key] = Array.from(attrs[key]);
            });
            return result;
          }
        } catch (e) {
          return {};
        }
      }
      return {};
    }
  );

  // Parse Variants
  const [variants, setVariants] = useState<any[]>(() => {
    if (initialData?.variants) {
      return initialData.variants.map((v: any) => ({
        ...v,
        options: JSON.parse(v.options),
      }));
    }
    return [];
  });

  const hasVariants = variants.length > 0;

  // ... (Giữ nguyên các hàm handleNameChange, handleAttributeChange, generateVariants) ...
  // Lưu ý: Copy lại các hàm logic từ bài trước nếu chưa có

  // Auto slug
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    if (!initialData) {
      // Chỉ auto slug khi tạo mới
      setSlug(slugify(e.target.value, { lower: true, locale: "vi" }));
    }
  };

  // Logic chọn thuộc tính & tạo biến thể (Copy lại từ bài trước)
  const handleAttributeChange = (attrName: string, value: string) => {
    setSelectedAttrs((prev) => {
      const currentValues = prev[attrName] || [];
      if (currentValues.includes(value)) {
        const newValues = currentValues.filter((v) => v !== value);
        if (newValues.length === 0) {
          const { [attrName]: _, ...rest } = prev;
          return rest;
        }
        return { ...prev, [attrName]: newValues };
      } else {
        return { ...prev, [attrName]: [...currentValues, value] };
      }
    });
  };

  const generateVariants = () => {
    const attrNames = Object.keys(selectedAttrs);
    if (attrNames.length === 0) return;
    const cartesian = (args: string[][]) =>
      args.reduce((a, b) => a.flatMap((d) => b.map((e) => [d, e].flat())), [
        [],
      ] as string[][]);
    const valuesArray = attrNames.map((name) => selectedAttrs[name]);
    const combinations = cartesian(valuesArray);

    const newVariants = combinations.map((combo) => {
      const options: Record<string, string> = {};
      combo.forEach((val, idx) => {
        options[attrNames[idx]] = val;
      });
      return {
        id: Math.random().toString(36).substr(2, 9),
        options,
        price: initialData?.price || 0, // Mặc định lấy giá cũ
        stock: 0,
        sku: "",
      };
    });
    setVariants(newVariants);
  };

  // Submit
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.append("description", desc);
    formData.append("variants", JSON.stringify(variants));
    formData.append(
      "selectedAttributes",
      JSON.stringify(Object.keys(selectedAttrs))
    );

    // Nếu có initialData -> Append ID để update
    if (initialData) {
      formData.append("id", initialData.id);
    }

    startTransition(async () => {
      // Chọn action tương ứng
      const res = initialData
        ? await updateProduct(formData)
        : await createProduct(formData);

      if (res.success) router.push("/dashboard/products");
      else alert(res.message);
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-20"
    >
      {/* CỘT TRÁI (8/12) */}
      <div className="lg:col-span-8 space-y-6">
        {/* Basic Info */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tên sản phẩm
            </label>
            <input
              name="name"
              value={name}
              onChange={handleNameChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md text-lg font-medium outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="VD: Áo thun..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Slug
            </label>
            <input
              name="slug"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              required
              className="w-full px-3 py-1.5 bg-gray-50 border border-gray-300 rounded text-sm text-gray-600 font-mono"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mô tả ngắn
            </label>
            <textarea
              name="shortDesc"
              defaultValue={initialData?.shortDesc}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
            />
          </div>
        </div>

        {/* TABS: THÔNG TIN & BIẾN THỂ */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="flex border-b border-gray-200 bg-gray-50">
            <button
              type="button"
              onClick={() => setActiveTab("general")}
              className={`px-6 py-3 text-sm font-medium ${
                activeTab === "general"
                  ? "bg-white border-t-2 border-indigo-500 text-indigo-600"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Giá & Kho hàng
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("attributes")}
              className={`px-6 py-3 text-sm font-medium ${
                activeTab === "attributes"
                  ? "bg-white border-t-2 border-indigo-500 text-indigo-600"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Biến thể & Thuộc tính{" "}
              {hasVariants && (
                <span className="ml-2 bg-indigo-100 text-indigo-700 px-1.5 rounded-full text-xs">
                  {variants.length}
                </span>
              )}
            </button>
          </div>

          <div className="p-6">
            {/* TAB 1: GIÁ & KHO */}
            <div className={activeTab === "general" ? "block" : "hidden"}>
              {hasVariants && (
                <div className="bg-blue-50 border border-blue-200 rounded-md p-4 text-sm text-blue-700 mb-4">
                  Sản phẩm đang dùng biến thể. Giá trị dưới đây là mặc định.
                </div>
              )}
              <div
                className={`grid grid-cols-2 gap-6 ${
                  hasVariants ? "opacity-75" : ""
                }`}
              >
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Giá bán (₫)
                  </label>
                  <input
                    type="number"
                    name="price"
                    defaultValue={initialData?.price}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Giá khuyến mãi (₫)
                  </label>
                  <input
                    type="number"
                    name="salePrice"
                    defaultValue={initialData?.salePrice || ""}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mã SKU
                  </label>
                  <input
                    name="sku"
                    defaultValue={initialData?.sku || ""}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tồn kho
                  </label>
                  <input
                    type="number"
                    name="stock"
                    defaultValue={initialData?.stock || 0}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    min="0"
                  />
                </div>
              </div>
            </div>

            {/* TAB 2: BIẾN THỂ */}
            <div className={activeTab === "attributes" ? "block" : "hidden"}>
              <div className="space-y-6">
                {/* Chọn thuộc tính */}
                <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
                  <div className="space-y-3">
                    {attributes.map((attr) => (
                      <div key={attr.id}>
                        <div className="text-sm font-medium text-gray-700 mb-1">
                          {attr.name}:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {attr.values.map((val: any) => (
                            <button
                              key={val.id}
                              type="button"
                              onClick={() =>
                                handleAttributeChange(attr.name, val.value)
                              }
                              className={`px-3 py-1 border rounded text-xs transition-colors ${
                                selectedAttrs[attr.name]?.includes(val.value)
                                  ? "bg-indigo-600 text-white border-indigo-600"
                                  : "bg-white text-gray-600 border-gray-300 hover:border-gray-400"
                              }`}
                            >
                              {val.value}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={generateVariants}
                    className="mt-4 w-full py-2 bg-indigo-100 text-indigo-700 font-medium text-sm rounded hover:bg-indigo-200"
                  >
                    Tạo / Reset Biến thể
                  </button>
                </div>

                {/* List Variants */}
                {hasVariants && (
                  <div className="border border-gray-200 rounded-md overflow-hidden">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-gray-100 font-medium text-gray-600">
                        <tr>
                          <th className="px-4 py-2">Biến thể</th>
                          <th className="px-4 py-2 w-28">Giá (₫)</th>
                          <th className="px-4 py-2 w-28">Kho</th>
                          <th className="px-4 py-2 w-28">SKU</th>
                          <th className="px-4 py-2 w-10"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {variants.map((v, idx) => (
                          <tr key={idx}>
                            <td className="px-4 py-2 font-medium">
                              {Object.values(v.options).join(" / ")}
                            </td>
                            <td className="px-4 py-2">
                              <input
                                type="number"
                                className="w-full border border-gray-300 rounded px-2 py-1 text-xs"
                                value={v.price}
                                onChange={(e) => {
                                  const newVars = [...variants];
                                  newVars[idx].price = e.target.value;
                                  setVariants(newVars);
                                }}
                              />
                            </td>
                            <td className="px-4 py-2">
                              <input
                                type="number"
                                className="w-full border border-gray-300 rounded px-2 py-1 text-xs"
                                value={v.stock}
                                onChange={(e) => {
                                  const newVars = [...variants];
                                  newVars[idx].stock = e.target.value;
                                  setVariants(newVars);
                                }}
                              />
                            </td>
                            <td className="px-4 py-2">
                              <input
                                className="w-full border border-gray-300 rounded px-2 py-1 text-xs"
                                value={v.sku || ""}
                                onChange={(e) => {
                                  const newVars = [...variants];
                                  newVars[idx].sku = e.target.value;
                                  setVariants(newVars);
                                }}
                              />
                            </td>
                            <td className="px-4 py-2 text-right">
                              <button
                                type="button"
                                onClick={() => {
                                  const newVars = variants.filter(
                                    (_, i) => i !== idx
                                  );
                                  setVariants(newVars);
                                }}
                                className="text-red-500 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Editor */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Mô tả chi tiết
          </label>
          <div className="prose max-w-none">
            <CKEditorInput initialData={desc} onChange={setDesc} />
          </div>
        </div>
      </div>

      {/* CỘT PHẢI (4/12) */}
      <div className="lg:col-span-4 space-y-6">
        {/* Publish */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Save className="w-4 h-4" /> Xuất bản
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Trạng thái
              </label>
              <select
                name="status"
                defaultValue={initialData?.status}
                className="w-full border border-gray-300 rounded-md px-3 py-2 bg-white"
              >
                <option value="ACTIVE">Hoạt động (Active)</option>
                <option value="DRAFT">Bản nháp (Draft)</option>
              </select>
            </div>
            <button
              disabled={isPending}
              className="w-full py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 font-medium disabled:opacity-50"
            >
              {isPending
                ? "Đang xử lý..."
                : initialData
                ? "Cập nhật sản phẩm"
                : "Lưu sản phẩm"}
            </button>
          </div>
        </div>

        {/* Category & Brand */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Danh mục
            </label>
            <select
              name="categoryId"
              defaultValue={initialData?.categoryId || ""}
              className="w-full border border-gray-300 rounded-md px-3 py-2 bg-white"
            >
              <option value="">-- Chọn danh mục --</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Thương hiệu
            </label>
            <select
              name="brandId"
              defaultValue={initialData?.brandId || ""}
              className="w-full border border-gray-300 rounded-md px-3 py-2 bg-white"
            >
              <option value="">-- Chọn thương hiệu --</option>
              {brands.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* MEDIA */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ảnh đại diện
            </label>
            <ImageUploader
              name="image"
              defaultValue={initialData?.image}
              label="Ảnh chính"
            />
          </div>

          <div className="border-t border-gray-100 pt-4">
            <MultiImageUploader
              name="gallery"
              defaultValue={initialGallery}
              label="Thư viện ảnh (Gallery)"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
