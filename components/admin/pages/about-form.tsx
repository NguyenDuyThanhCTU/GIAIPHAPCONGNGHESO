"use client";

import { updateSettings } from "@/actions/settings";
import { useState, useTransition } from "react";
import {
  Save,
  Info,
  Image as ImageIcon,
  Target,
  Eye,
  Heart,
} from "lucide-react";
import { ImageUploader } from "../ui/image-uploader";
import dynamic from "next/dynamic";
import { AboutFormProps } from "@types";

const CKEditorInput = dynamic(
  () => import("@/components/admin/ui/ckeditor-input"),
  {
    ssr: false,
    loading: () => (
      <div className="h-[400px] bg-gray-100 rounded animate-pulse"></div>
    ),
  }
);

export function AboutPageForm({ settings }: { settings: AboutFormProps }) {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const [content, setContent] = useState(settings.page_about_content || "");
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      await updateSettings(formData);
      setMessage("Đã lưu nội dung trang Giới thiệu!");
      setTimeout(() => setMessage(null), 3000);
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl pb-20">
      {/* Toast Notification */}
      {message && (
        <div className="fixed top-4 right-4 z-50 px-4 py-3 bg-green-50 text-green-800 rounded-md shadow-lg border border-green-200 animate-in slide-in-from-top-5">
          {message}
        </div>
      )}

      {/* 1. BANNER & TIÊU ĐỀ */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
          <ImageIcon className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">Banner & Mở đầu</h3>
        </div>
        <div className="p-6 space-y-6">
          <ImageUploader
            label="Banner đầu trang"
            name="page_about_banner"
            defaultValue={settings.page_about_banner}
            description="Ảnh khổ rộng (VD: 1920x500px) hiển thị ngay dưới Menu."
          />

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Tiêu đề trang
            </label>
            <input
              type="text"
              name="page_about_title"
              defaultValue={settings.page_about_title || "Về chúng tôi"}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Đoạn giới thiệu ngắn (Intro)
            </label>
            <textarea
              name="page_about_intro"
              rows={3}
              defaultValue={settings.page_about_intro}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
              placeholder="Lời chào mừng ngắn gọn..."
            />
          </div>
        </div>
      </div>

      {/* 2. NỘI DUNG CHÍNH (HTML) */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
          <Info className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">
            Câu chuyện thương hiệu
          </h3>
        </div>
        <div className="p-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nội dung chi tiết (Hỗ trợ HTML)
          </label>
          <div>
            <input type="hidden" name="page_about_content" value={content} />

            <div className="prose max-w-none">
              <CKEditorInput
                initialData={content}
                onChange={(data) => setContent(data)}
              />
            </div>
          </div>
          <p className="mt-2 text-xs text-gray-500">
            * Mẹo: Bạn có thể viết HTML cơ bản (thẻ p, h2, ul, li) hoặc copy nội
            dung từ Word vào đây.
          </p>
        </div>
      </div>

      {/* 3. TẦM NHÌN & SỨ MỆNH */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Sứ mệnh */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
            <Target className="w-5 h-5 text-red-600" />
            <h3 className="font-semibold text-gray-900">Sứ mệnh (Mission)</h3>
          </div>
          <div className="p-6">
            <textarea
              name="page_about_mission"
              rows={5}
              defaultValue={settings.page_about_mission}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
              placeholder="Sứ mệnh của chúng tôi là..."
            />
          </div>
        </div>

        {/* Tầm nhìn */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
            <Eye className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Tầm nhìn (Vision)</h3>
          </div>
          <div className="p-6">
            <textarea
              name="page_about_vision"
              rows={5}
              defaultValue={settings.page_about_vision}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
              placeholder="Trở thành công ty hàng đầu về..."
            />
          </div>
        </div>
      </div>

      {/* 4. GIÁ TRỊ CỐT LÕI */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
          <Heart className="w-5 h-5 text-pink-600" />
          <h3 className="font-semibold text-gray-900">
            Giá trị cốt lõi (Core Values)
          </h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Giá trị 1
            </label>
            <input
              name="page_about_value_1"
              defaultValue={settings.page_about_value_1}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              placeholder="Tín"
            />
            <textarea
              name="page_about_value_desc_1"
              rows={2}
              defaultValue={settings.page_about_value_desc_1}
              className="mt-2 block w-full border border-gray-300 rounded-md px-3 py-2 text-xs"
              placeholder="Mô tả..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Giá trị 2
            </label>
            <input
              name="page_about_value_2"
              defaultValue={settings.page_about_value_2}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              placeholder="Tâm"
            />
            <textarea
              name="page_about_value_desc_2"
              rows={2}
              defaultValue={settings.page_about_value_desc_2}
              className="mt-2 block w-full border border-gray-300 rounded-md px-3 py-2 text-xs"
              placeholder="Mô tả..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Giá trị 3
            </label>
            <input
              name="page_about_value_3"
              defaultValue={settings.page_about_value_3}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              placeholder="Tốc"
            />
            <textarea
              name="page_about_value_desc_3"
              rows={2}
              defaultValue={settings.page_about_value_desc_3}
              className="mt-2 block w-full border border-gray-300 rounded-md px-3 py-2 text-xs"
              placeholder="Mô tả..."
            />
          </div>
        </div>
      </div>

      {/* SEO RIÊNG CHO TRANG GIỚI THIỆU */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
          <h3 className="font-semibold text-gray-900">
            Tối ưu SEO (Trang giới thiệu)
          </h3>
        </div>
        <div className="p-6 grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Meta Title
            </label>
            <input
              name="page_about_seo_title"
              defaultValue={settings.page_about_seo_title}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              placeholder="Mặc định: Tiêu đề trang"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Meta Description
            </label>
            <textarea
              name="page_about_seo_desc"
              rows={2}
              defaultValue={settings.page_about_seo_desc}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
        </div>
      </div>

      {/* ACTION BUTTON */}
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
              <Save className="w-4 h-4" /> Lưu nội dung
            </>
          )}
        </button>
      </div>
    </form>
  );
}
