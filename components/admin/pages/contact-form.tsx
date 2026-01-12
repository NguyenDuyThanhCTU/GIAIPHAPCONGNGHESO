"use client";

import { updateSettings } from "@/actions/settings";
import { useState, useTransition } from "react";
import { Save, MapPin, Image as ImageIcon, Search } from "lucide-react";
import dynamic from "next/dynamic";
import { ImageUploader } from "../ui/image-uploader";
import { ContactFormProps } from "@types";

// Import CKEditor (Lazy load)
const CKEditorInput = dynamic(
  () => import("@/components/admin/ui/ckeditor-input"),
  {
    ssr: false,
    loading: () => (
      <div className="h-[300px] bg-gray-100 animate-pulse rounded-md"></div>
    ),
  }
);

export function ContactPageForm({ settings }: { settings: ContactFormProps }) {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const [content, setContent] = useState(settings.page_contact_content || "");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      await updateSettings(formData);
      setMessage("Đã lưu nội dung trang Liên hệ!");
      setTimeout(() => setMessage(null), 3000);
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl pb-20">
      {/* Toast */}
      {message && (
        <div className="fixed top-4 right-4 z-50 px-4 py-3 bg-green-50 text-green-800 rounded-md shadow-lg border border-green-200 animate-in slide-in-from-top-5">
          {message}
        </div>
      )}

      {/* 1. BANNER & HEADER */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
          <ImageIcon className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">Banner & Tiêu đề</h3>
        </div>
        <div className="p-6 space-y-6">
          <ImageUploader
            label="Banner đầu trang"
            name="page_contact_banner"
            defaultValue={settings.page_contact_banner}
            description="Ảnh khổ rộng (VD: 1920x400px)."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Tiêu đề trang
              </label>
              <input
                type="text"
                name="page_contact_title"
                defaultValue={
                  settings.page_contact_title || "Liên hệ với chúng tôi"
                }
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Mô tả ngắn (Subtitle)
              </label>
              <input
                type="text"
                name="page_contact_sub"
                defaultValue={settings.page_contact_sub}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
                placeholder="Chúng tôi luôn lắng nghe ý kiến của bạn..."
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2. BẢN ĐỒ GOOGLE MAPS */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-red-600" />
          <h3 className="font-semibold text-gray-900">Bản đồ (Google Maps)</h3>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Mã nhúng bản đồ (Iframe)
            </label>
            <textarea
              name="page_contact_map"
              rows={4}
              defaultValue={settings.page_contact_map}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm font-mono text-xs"
              placeholder='<iframe src="https://www.google.com/maps/embed?pb=..." width="600" height="450" ...></iframe>'
            />
            <p className="mt-2 text-xs text-gray-500">
              * Hướng dẫn: Vào Google Maps {">"} Tìm địa chỉ của bạn {">"} Bấm
              nút "Chia sẻ" {">"} Chọn tab "Nhúng bản đồ" {">"} Copy mã HTML và
              dán vào đây.
            </p>
          </div>

          {/* Preview Map */}
          {settings.page_contact_map && (
            <div className="mt-4 border border-gray-200 rounded-lg overflow-hidden aspect-video bg-gray-50">
              <div
                dangerouslySetInnerHTML={{ __html: settings.page_contact_map }}
                className="w-full h-full [&>iframe]:w-full [&>iframe]:h-full"
              />
            </div>
          )}
        </div>
      </div>

      {/* 3. NỘI DUNG TÙY CHỈNH (RICH TEXT) */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
          <ImageIcon className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">
            Nội dung / Thông tin thêm
          </h3>
        </div>
        <div className="p-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Thông tin chi tiết
          </label>
          <p className="text-xs text-gray-500 mb-4">
            Phần này sẽ hiển thị bên cạnh hoặc dưới Form liên hệ (tùy giao
            diện). Bạn có thể điền thông tin Showroom, Giờ làm việc chi tiết...
          </p>

          <input type="hidden" name="page_contact_content" value={content} />
          <div className="prose max-w-none">
            <CKEditorInput
              initialData={content}
              onChange={(data) => setContent(data)}
            />
          </div>
        </div>
      </div>

      {/* 4. SEO */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
          <Search className="w-5 h-5 text-blue-600" />
          <h3 className="font-semibold text-gray-900">
            Tối ưu SEO (Trang Liên hệ)
          </h3>
        </div>
        <div className="p-6 grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Meta Title
            </label>
            <input
              name="page_contact_seo_title"
              defaultValue={settings.page_contact_seo_title}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              placeholder="Mặc định: Liên hệ với chúng tôi"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Meta Description
            </label>
            <textarea
              name="page_contact_seo_desc"
              rows={2}
              defaultValue={settings.page_contact_seo_desc}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
        </div>
      </div>

      {/* BUTTON */}
      <div className="fixed bottom-0 right-0 left-0 sm:left-64 bg-white/80 backdrop-blur-md p-4 border-t border-gray-200 flex justify-end gap-3 z-40">
        <button
          type="submit"
          disabled={isPending}
          className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all disabled:opacity-50"
        >
          {isPending ? (
            "Đang lưu..."
          ) : (
            <>
              <Save className="w-4 h-4" /> Lưu cấu hình
            </>
          )}
        </button>
      </div>
    </form>
  );
}
