"use client";

import { updateSettings } from "@/actions/settings";
import { useState, useTransition } from "react";
import { Save, FileText, Map } from "lucide-react";
import { SeoFilesProps } from "@types";

export function SeoFilesForm({ settings }: { settings: SeoFilesProps }) {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      await updateSettings(formData);
      setMessage("Đã lưu cấu hình file!");
      setTimeout(() => setMessage(null), 3000);
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
      {message && (
        <div className="p-3 bg-green-50 text-green-700 rounded border border-green-200">
          {message}
        </div>
      )}

      {/* ROBOTS.TXT */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
        <div className="flex items-center gap-2 mb-4 border-b pb-2">
          <FileText className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">File Robots.txt</h3>
        </div>
        <p className="text-sm text-gray-500 mb-2">
          Quy định quyền truy cập của các bot tìm kiếm.
        </p>
        <textarea
          name="seo_robots_txt"
          rows={8}
          defaultValue={settings.seo_robots_txt || "User-agent: *\nAllow: /"}
          className="block w-full px-3 py-2 border border-gray-300 rounded-md font-mono text-sm bg-gray-50"
        />
      </div>

      {/* SITEMAP INFO */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
        <div className="flex items-center gap-2 mb-4 border-b pb-2">
          <Map className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">
            Sitemap (Sơ đồ trang web)
          </h3>
        </div>
        <p className="text-sm text-gray-500 mb-4">
          Sitemap được hệ thống tự động tạo dựa trên nội dung bài viết và sản
          phẩm.
        </p>

        <div className="flex items-center gap-4">
          <a
            href="/sitemap.xml"
            target="_blank"
            className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            Xem Sitemap.xml
          </a>
          <span className="text-xs text-gray-400">
            Link: {typeof window !== "undefined" ? window.location.origin : ""}
            /sitemap.xml
          </span>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          disabled={isPending}
          className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50 flex gap-2"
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
