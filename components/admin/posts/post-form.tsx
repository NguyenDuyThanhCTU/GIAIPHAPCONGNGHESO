"use client";

import { upsertPost } from "@/actions/posts";

import { useState, useTransition } from "react";
import dynamic from "next/dynamic";
import { Save, ArrowLeft, Globe, FileText, Hash } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import slugify from "slugify";
import { ImageUploader } from "../ui/image-uploader";
import { TagSelect } from "./tag-select";
import { CategoryManagerProps, PostProps, TagManagerProps } from "@types";

// CKEditor Lazy Load
const CKEditorInput = dynamic(
  () => import("@/components/admin/ui/ckeditor-input"),
  {
    ssr: false,
    loading: () => (
      <div className="h-[500px] bg-gray-50 animate-pulse border rounded-lg"></div>
    ),
  }
);

interface PostFormProps {
  categories: CategoryManagerProps[];
  tags: TagManagerProps[]; // <-- Thêm prop danh sách tất cả Tags
  initialData?: PostProps;
}

export function PostForm({
  categories,
  tags: allTags,
  initialData,
}: PostFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>(
    initialData?.tags?.map((t: any) => t.id) || []
  );
  // State quản lý
  const [title, setTitle] = useState(initialData?.title || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [content, setContent] = useState(initialData?.content || "");

  // Tự động tạo slug khi nhập title (chỉ khi đang tạo mới)
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTitle(val);
    if (!initialData) {
      setSlug(slugify(val, { lower: true, locale: "vi" }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    // Append các field state thủ công
    formData.append("content", content);
    formData.append("tagIds", JSON.stringify(selectedTagIds));
    if (initialData) {
      // Logic Update (sẽ xử lý ở trang Edit)
    }

    startTransition(async () => {
      const res = await upsertPost(formData, initialData?.id);
      if (res.success) {
        router.push("/dashboard/posts");
        router.refresh();
      } else {
        alert(res.message);
      }
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-20"
    >
      {/* CỘT TRÁI (NỘI DUNG CHÍNH) */}
      <div className="lg:col-span-2 space-y-6">
        {/* Title & Slug */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tiêu đề bài viết
            </label>
            <input
              name="title"
              value={title}
              onChange={handleTitleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none text-lg font-medium"
              placeholder="Nhập tiêu đề bài viết..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1 flex items-center gap-1">
              <Globe className="w-3 h-3" /> Đường dẫn (Slug)
            </label>
            <input
              name="slug"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              required
              className="w-full px-3 py-1.5 bg-gray-50 border border-gray-300 rounded text-sm text-gray-600 font-mono"
            />
          </div>
        </div>

        {/* Excerpt */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Mô tả ngắn (Sapo)
          </label>
          <textarea
            name="excerpt"
            rows={3}
            defaultValue={initialData?.excerpt}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-indigo-500 outline-none text-sm"
            placeholder="Tóm tắt nội dung bài viết..."
          />
        </div>

        {/* Content Editor */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nội dung chi tiết
          </label>
          <div className="prose max-w-none">
            <CKEditorInput initialData={content} onChange={setContent} />
          </div>
        </div>
      </div>

      {/* CỘT PHẢI (THÔNG TIN BỔ SUNG) */}
      <div className="space-y-6">
        {/* Publish Action */}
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
                defaultValue={initialData?.status || "PUBLISHED"}
                className="w-full border border-gray-300 rounded-md px-3 py-2 bg-white"
              >
                <option value="PUBLISHED">Đã xuất bản</option>
                <option value="DRAFT">Bản nháp</option>
                <option value="ARCHIVED">Lưu trữ</option>
              </select>
            </div>
            <button
              disabled={isPending}
              className="w-full py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 font-medium disabled:opacity-50"
            >
              {isPending
                ? "Đang xử lý..."
                : initialData
                ? "Cập nhật"
                : "Đăng bài viết"}
            </button>
            <Link
              href="/dashboard/posts"
              className="block text-center text-sm text-gray-500 hover:underline"
            >
              Quay lại danh sách
            </Link>
          </div>
        </div>

        {/* Categories */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <FileText className="w-4 h-4" /> Chuyên mục
          </h3>
          <select
            name="categoryId"
            defaultValue={initialData?.categoryId || ""}
            className="w-full border border-gray-300 rounded-md px-3 py-2 bg-white"
          >
            <option value="">-- Chọn chuyên mục --</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
          {categories.length === 0 && (
            <p className="text-xs text-red-500 mt-2">
              Chưa có chuyên mục nào. Hãy tạo chuyên mục trước.
            </p>
          )}
        </div>

        {/* Thumbnail */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-4">Ảnh đại diện</h3>
          <ImageUploader
            name="thumbnail"
            defaultValue={initialData?.thumbnail}
            label="Tải ảnh lên"
          />
        </div>

        {/* Tags */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
            <Hash className="w-4 h-4" /> Thẻ (Tags)
          </h3>

          {/* Component chọn Tag mới */}
          <TagSelect
            allTags={allTags}
            selectedTagIds={selectedTagIds}
            onChange={setSelectedTagIds}
          />

          <p className="text-xs text-gray-500 mt-2">
            Chọn từ danh sách có sẵn.
          </p>
        </div>
      </div>
    </form>
  );
}
