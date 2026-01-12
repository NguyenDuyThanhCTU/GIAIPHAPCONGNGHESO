"use client";

import { updateSettings } from "@/actions/settings";
import { useState, useTransition } from "react";
import { Save, Search, FileCode, Globe, Shield, Code } from "lucide-react";
import { ImageUploader } from "../ui/image-uploader";
import { SeoGeneralProps } from "@types";

export function SeoGeneralForm({ settings }: { settings: SeoGeneralProps }) {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage(null);
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      const res = await updateSettings(formData); // Tái sử dụng action updateSettings
      if (res.success) {
        setMessage({ type: "success", text: res.message });
      } else {
        setMessage({ type: "error", text: res.message });
      }
      setTimeout(() => setMessage(null), 3000);
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl pb-20">
      {/* Toast Notification */}
      {message && (
        <div
          className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-md shadow-lg border animate-in slide-in-from-top-5 ${
            message.type === "success"
              ? "bg-green-50 border-green-200 text-green-800"
              : "bg-red-50 border-red-200 text-red-800"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* 1. CẤU HÌNH META MẶC ĐỊNH */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
          <Search className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">Meta Tags Mặc định</h3>
        </div>
        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Cấu trúc Tiêu đề (Title Template)
            </label>
            <input
              type="text"
              name="seo_title_template"
              defaultValue={settings.seo_title_template || "%s | Tên Website"}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
              placeholder="%s | Tên Website"
            />
            <p className="mt-1 text-xs text-gray-500">
              Trong đó <code>%s</code> là tiêu đề của từng trang con.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Mô tả mặc định (Meta Description)
            </label>
            <textarea
              name="seo_description"
              rows={3}
              defaultValue={settings.seo_description}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
              placeholder="Mô tả ngắn gọn về website của bạn (khoảng 150-160 ký tự)..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Từ khóa chính (Meta Keywords)
            </label>
            <input
              type="text"
              name="seo_keywords"
              defaultValue={settings.seo_keywords}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
              placeholder="thời trang, quần áo, giày dép,..."
            />
            <p className="mt-1 text-xs text-gray-500">
              Phân cách các từ khóa bằng dấu phẩy.
            </p>
          </div>

          <ImageUploader
            label="Ảnh chia sẻ mặc định (OG Image)"
            name="seo_og_image"
            defaultValue={settings.seo_og_image}
            description="Ảnh này sẽ hiện khi chia sẻ trang chủ hoặc các trang không có ảnh đại diện riêng (Size: 1200x630px)."
          />
        </div>
      </div>

      {/* 2. INDEXING & ROBOTS */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
          <FileCode className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">
            Lập chỉ mục (Indexing)
          </h3>
        </div>
        <div className="p-6 space-y-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center h-5">
              <input
                id="seo_noindex"
                name="seo_noindex"
                type="checkbox"
                defaultChecked={settings.seo_noindex === "true"}
                value="true" // Khi check sẽ gửi value="true"
                className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300 rounded"
              />
            </div>
            <div className="text-sm">
              <label
                htmlFor="seo_noindex"
                className="font-medium text-gray-700"
              >
                Chặn lập chỉ mục (Noindex)
              </label>
              <p className="text-gray-500">
                Nếu bật, website sẽ không xuất hiện trên Google (Dùng khi đang
                bảo trì hoặc chưa hoàn thiện).
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. XÁC MINH CHỦ SỞ HỮU */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
          <Shield className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">
            Xác minh Webmaster Tool
          </h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Google Search Console (HTML Tag)
            </label>
            <input
              type="text"
              name="verification_google"
              defaultValue={settings.verification_google}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
              placeholder='<meta name="google-site-verification" content="..." />'
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Bing Webmaster Tools
            </label>
            <input
              type="text"
              name="verification_bing"
              defaultValue={settings.verification_bing}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
            />
          </div>
        </div>
      </div>

      {/* 4. CHÈN SCRIPT (ANALYTICS / PIXEL) */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
          <Code className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">
            Chèn Script (Analytics, Pixel, Chat...)
          </h3>
        </div>
        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Header Scripts (Trong thẻ <code>&lt;head&gt;</code>)
            </label>
            <textarea
              name="scripts_header"
              rows={6}
              defaultValue={settings.scripts_header}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm font-mono text-xs"
              placeholder="<script>...</script>"
            />
            <p className="mt-1 text-xs text-gray-500">
              Thường dùng cho Google Analytics, Google Tag Manager, Facebook
              Pixel.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Body Scripts (Đầu thẻ <code>&lt;body&gt;</code>)
            </label>
            <textarea
              name="scripts_body"
              rows={6}
              defaultValue={settings.scripts_body}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm font-mono text-xs"
            />
            <p className="mt-1 text-xs text-gray-500">
              Thường dùng cho code `noscript` của GTM hoặc các tool chat
              support.
            </p>
          </div>
        </div>
      </div>

      {/* FOOTER ACTION */}
      <div className="fixed bottom-0 right-0 left-0 sm:left-64 bg-white/80 backdrop-blur-md p-4 border-t border-gray-200 flex justify-end gap-3 z-40">
        <button
          type="submit"
          disabled={isPending}
          className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all disabled:opacity-50"
        >
          {isPending ? (
            <>
              <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
              Đang lưu...
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              Lưu cấu hình
            </>
          )}
        </button>
      </div>
    </form>
  );
}
