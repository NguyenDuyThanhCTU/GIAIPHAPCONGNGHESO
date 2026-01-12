"use client";

import { updateSettings } from "@/actions/settings";
import { useState, useTransition } from "react";
import { Save, LayoutTemplate, Link as LinkIcon, Type } from "lucide-react";
import { FooterProps, MenuProps } from "@types";

interface FooterFormProps {
  settings: FooterProps;
  menus: MenuProps[]; // Danh sách menu để chọn
}

export function FooterSettingsForm({ settings, menus }: FooterFormProps) {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      await updateSettings(formData);
      setMessage("Đã lưu cấu hình Footer!");
      setTimeout(() => setMessage(null), 3000);
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 max-w-5xl pb-20 text-black"
    >
      {/* Toast */}
      {message && (
        <div className="fixed top-4 right-4 z-50 px-4 py-3 bg-green-50 text-green-800 rounded-md shadow-lg border border-green-200">
          {message}
        </div>
      )}

      {/* CỘT 1: THÔNG TIN CÔNG TY */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
          <LayoutTemplate className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">Cột 1: Giới thiệu</h3>
        </div>
        <div className="p-6 space-y-4">
          <p className="text-sm text-gray-500 mb-2">
            * Logo và Địa chỉ sẽ được lấy tự động từ phần{" "}
            <b>Cài đặt cửa hàng</b>.
          </p>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Tiêu đề cột
            </label>
            <input
              name="footer_col1_title"
              defaultValue={settings.footer_col1_title || "Về chúng tôi"}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Mô tả ngắn
            </label>
            <textarea
              name="footer_desc"
              rows={4}
              defaultValue={settings.footer_desc}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
              placeholder="Giới thiệu ngắn gọn về công ty hiển thị dưới logo..."
            />
          </div>
        </div>
      </div>

      {/* CỘT 2 & 3: CHỌN MENU LIÊN KẾT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Cột 2 */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
            <LinkIcon className="w-5 h-5 text-indigo-600" />
            <h3 className="font-semibold text-gray-900">Cột 2: Liên kết</h3>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Tiêu đề cột
              </label>
              <input
                name="footer_col2_title"
                defaultValue={settings.footer_col2_title || "Chính sách"}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Chọn Menu hiển thị
              </label>
              <select
                name="footer_col2_menu"
                defaultValue={settings.footer_col2_menu || ""}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm sm:text-sm"
              >
                <option value="">-- Không chọn --</option>
                {menus.map((m) => (
                  <option key={m.id} value={m.slug}>
                    {m.title} (Slug: {m.slug})
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs text-gray-500">
                Menu được quản lý tại trang{" "}
                <a
                  href="/dashboard/appearance/menus"
                  className="text-indigo-600 hover:underline"
                >
                  Quản lý Menu
                </a>
                .
              </p>
            </div>
          </div>
        </div>

        {/* Cột 3 */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
            <LinkIcon className="w-5 h-5 text-indigo-600" />
            <h3 className="font-semibold text-gray-900">Cột 3: Liên kết</h3>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Tiêu đề cột
              </label>
              <input
                name="footer_col3_title"
                defaultValue={settings.footer_col3_title || "Hỗ trợ"}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Chọn Menu hiển thị
              </label>
              <select
                name="footer_col3_menu"
                defaultValue={settings.footer_col3_menu || ""}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm sm:text-sm"
              >
                <option value="">-- Không chọn --</option>
                {menus.map((m) => (
                  <option key={m.id} value={m.slug}>
                    {m.title} (Slug: {m.slug})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* CỘT 4 & COPYRIGHT */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
          <Type className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">Cột 4 & Bản quyền</h3>
        </div>
        <div className="p-6 space-y-6">
          <div className="flex items-center gap-4">
            <input
              type="checkbox"
              id="footer_show_social"
              name="footer_show_social"
              defaultChecked={settings.footer_show_social === "true"}
              value="true"
              className="h-4 w-4 text-indigo-600 border-gray-300 rounded"
            />
            <label
              htmlFor="footer_show_social"
              className="text-sm font-medium text-gray-700"
            >
              Hiển thị các icon Mạng xã hội ở Cột 4?
            </label>
          </div>

          <div className="flex items-center gap-4">
            <input
              type="checkbox"
              id="footer_show_newsletter"
              name="footer_show_newsletter"
              defaultChecked={settings.footer_show_newsletter === "true"}
              value="true"
              className="h-4 w-4 text-indigo-600 border-gray-300 rounded"
            />
            <label
              htmlFor="footer_show_newsletter"
              className="text-sm font-medium text-gray-700"
            >
              Hiển thị form đăng ký nhận tin (Newsletter)?
            </label>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <label className="block text-sm font-medium text-gray-700">
              Dòng bản quyền (Copyright)
            </label>
            <input
              name="footer_copyright"
              defaultValue={
                settings.footer_copyright || "© 2026 Bản quyền thuộc về ..."
              }
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
            />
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
            "Đang lưu..."
          ) : (
            <>
              <Save className="w-4 h-4" /> Lưu cấu hình Footer
            </>
          )}
        </button>
      </div>
    </form>
  );
}
