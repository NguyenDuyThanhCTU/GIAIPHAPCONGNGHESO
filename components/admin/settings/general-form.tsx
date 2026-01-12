"use client";

import { updateSettings } from "@/actions/settings";
import { useState, useTransition } from "react";
import {
  Save,
  Globe,
  Phone,
  MapPin,
  Share2,
  ImageIcon,
  Building2,
  Clock,
  ShieldCheck,
  Users,
} from "lucide-react";
import { ImageUploader } from "../ui/image-uploader";
import { Repeater } from "../ui/repeater";
import { GeneralSettingsProps } from "@types";

export function GeneralSettingsForm({
  settings,
}: {
  settings: GeneralSettingsProps;
}) {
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
      const res = await updateSettings(formData);
      if (res.success) {
        setMessage({ type: "success", text: res.message });
      } else {
        setMessage({ type: "error", text: res.message });
      }
      setTimeout(() => setMessage(null), 3000);
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8 max-w-6xl pb-20 text-black"
    >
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

      {/* 1. THÔNG TIN PHÁP LÝ & CƠ BẢN */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">
            Thông tin Pháp lý & Cơ bản
          </h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700">
              Tên Doanh nghiệp / Cửa hàng
            </label>
            <input
              type="text"
              name="site_name"
              defaultValue={settings.site_name}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Mã số thuế / GPKD
            </label>
            <input
              type="text"
              name="tax_id"
              defaultValue={settings.tax_id}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Người đại diện pháp luật
            </label>
            <input
              type="text"
              name="representative"
              defaultValue={settings.representative}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Ngày thành lập
            </label>
            <input
              type="text"
              name="founding_date"
              defaultValue={settings.founding_date}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
              placeholder="VD: 20/10/2010"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Slogan / Khẩu hiệu
            </label>
            <input
              type="text"
              name="site_slogan"
              defaultValue={settings.site_slogan}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
            />
          </div>
        </div>
      </div>

      {/* 2. HÌNH ẢNH THƯƠNG HIỆU */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
          <ImageIcon className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">Hình ảnh thương hiệu</h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <ImageUploader
            label="Logo Chính (Header)"
            name="site_logo"
            defaultValue={settings.site_logo}
            description="Logo hiển thị trên thanh menu. Nên dùng ảnh PNG trong suốt."
          />
          <ImageUploader
            label="Logo Chân trang (Footer - Trắng)"
            name="site_logo_footer"
            defaultValue={settings.site_logo_footer}
            description="Logo hiển thị ở nền tối dưới chân trang (nếu có)."
          />
          <ImageUploader
            label="Favicon"
            name="site_favicon"
            defaultValue={settings.site_favicon}
            description="Icon nhỏ trên tab trình duyệt (32x32px)."
          />
          <ImageUploader
            label="Ảnh mặc định khi chia sẻ (OG Image)"
            name="site_og_image"
            defaultValue={settings.site_og_image}
            description="Ảnh hiện ra khi chia sẻ link web lên Facebook/Zalo."
          />
        </div>
      </div>

      {/* 3. LIÊN HỆ & THỜI GIAN LÀM VIỆC */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
          <Clock className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">Liên hệ & Thời gian</h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="col-span-1 md:col-span-3">
            <h4 className="text-xs font-bold text-gray-400 uppercase mb-3">
              Thông tin liên lạc
            </h4>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Hotline chính
            </label>
            <input
              type="text"
              name="hotline"
              defaultValue={settings.hotline}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Hotline phụ (CSKH)
            </label>
            <input
              type="text"
              name="hotline_2"
              defaultValue={settings.hotline_2}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Số Zalo OA / Cá nhân
            </label>
            <input
              type="text"
              name="zalo_number"
              defaultValue={settings.zalo_number}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email chính
            </label>
            <input
              type="email"
              name="contact_email"
              defaultValue={settings.contact_email}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email phụ (Tuyển dụng/Sale)
            </label>
            <input
              type="email"
              name="contact_email_2"
              defaultValue={settings.contact_email_2}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Fax (Nếu có)
            </label>
            <input
              type="text"
              name="fax"
              defaultValue={settings.fax}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
            />
          </div>

          <div className="col-span-1 md:col-span-3 border-t border-gray-100 pt-4 mt-2">
            <h4 className="text-xs font-bold text-gray-400 uppercase mb-3">
              Giờ làm việc
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Thứ 2 - Thứ 6
                </label>
                <input
                  type="text"
                  name="work_hours_mon_fri"
                  defaultValue={settings.work_hours_mon_fri}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md sm:text-sm"
                  placeholder="8:00 - 17:30"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Thứ 7 / Chủ nhật
                </label>
                <input
                  type="text"
                  name="work_hours_weekend"
                  defaultValue={settings.work_hours_weekend}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md sm:text-sm"
                  placeholder="8:00 - 12:00 (Chủ nhật nghỉ)"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. ĐỊA CHỈ & CHI NHÁNH (Sử dụng Repeater) */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
          <Building2 className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">Địa chỉ & Chi nhánh</h3>
        </div>
        <div className="p-6">
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Địa chỉ trụ sở chính
            </label>
            <input
              type="text"
              name="address"
              defaultValue={settings.address}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Bản đồ Google Maps (Iframe)
            </label>
            <textarea
              name="google_maps"
              defaultValue={settings.google_maps}
              rows={3}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm font-mono text-xs"
            />
          </div>

          {/* REPEATER: DANH SÁCH CHI NHÁNH */}
          <div className="border-t border-gray-100 pt-4">
            <Repeater
              label="Danh sách Chi nhánh / Kho hàng"
              name="branches_list" // Key này sẽ lưu JSON vào DB
              initialData={settings.branches_list}
              fields={[
                {
                  key: "name",
                  label: "Tên chi nhánh",
                  placeholder: "VD: Chi nhánh Hà Nội",
                },
                {
                  key: "address",
                  label: "Địa chỉ chi tiết",
                  placeholder: "Số 1, Đường A, Quận B...",
                },
                {
                  key: "phone",
                  label: "SĐT Chi nhánh",
                  placeholder: "09xxx...",
                },
              ]}
            />
          </div>
        </div>
      </div>

      {/* 5. MẠNG XÃ HỘI & ỨNG DỤNG (Thêm rất nhiều) */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
          <Share2 className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">Mạng xã hội & Kết nối</h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Facebook Fanpage
            </label>
            <input
              type="url"
              name="social_facebook"
              defaultValue={settings.social_facebook}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md sm:text-sm"
              placeholder="https://facebook.com/..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Messenger (Link Chat)
            </label>
            <input
              type="url"
              name="social_messenger"
              defaultValue={settings.social_messenger}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md sm:text-sm"
              placeholder="https://m.me/..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Zalo (Link Chat)
            </label>
            <input
              type="url"
              name="social_zalo"
              defaultValue={settings.social_zalo}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md sm:text-sm"
              placeholder="https://zalo.me/..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              WhatsApp (Link Chat)
            </label>
            <input
              type="url"
              name="social_whatsapp"
              defaultValue={settings.social_whatsapp}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md sm:text-sm"
              placeholder="https://wa.me/..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Telegram
            </label>
            <input
              type="url"
              name="social_telegram"
              defaultValue={settings.social_telegram}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md sm:text-sm"
              placeholder="https://t.me/..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Youtube Channel
            </label>
            <input
              type="url"
              name="social_youtube"
              defaultValue={settings.social_youtube}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md sm:text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              TikTok
            </label>
            <input
              type="url"
              name="social_tiktok"
              defaultValue={settings.social_tiktok}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md sm:text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Instagram
            </label>
            <input
              type="url"
              name="social_instagram"
              defaultValue={settings.social_instagram}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md sm:text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              LinkedIn
            </label>
            <input
              type="url"
              name="social_linkedin"
              defaultValue={settings.social_linkedin}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md sm:text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Twitter (X)
            </label>
            <input
              type="url"
              name="social_twitter"
              defaultValue={settings.social_twitter}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md sm:text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Pinterest
            </label>
            <input
              type="url"
              name="social_pinterest"
              defaultValue={settings.social_pinterest}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md sm:text-sm"
            />
          </div>
        </div>
      </div>

      {/* 6. ĐỐI TÁC (Sử dụng Repeater) */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
          <Users className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">Đối tác tiêu biểu</h3>
        </div>
        <div className="p-6">
          <Repeater
            label="Danh sách Đối tác (Link Logo và Website)"
            name="partners_list"
            initialData={settings.partners_list}
            fields={[
              { key: "name", label: "Tên đối tác" },
              { key: "website", label: "Website URL" },
              { key: "logo_url", label: "Link Logo (Copy URL từ Media)" },
            ]}
          />
          <p className="text-xs text-gray-500 mt-2">
            * Mẹo: Bạn nên upload ảnh logo vào Media trước, sau đó copy đường
            dẫn dán vào đây.
          </p>
        </div>
      </div>

      {/* STICKY FOOTER */}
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
              Lưu thay đổi
            </>
          )}
        </button>
      </div>
    </form>
  );
}
