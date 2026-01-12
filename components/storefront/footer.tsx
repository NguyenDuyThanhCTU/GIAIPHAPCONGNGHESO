import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";

interface FooterProps {
  settings: Record<string, string>;
  menuItems: any[]; // Menu Footer
}

export function Footer({ settings, menuItems }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* CỘT 1: THÔNG TIN CÔNG TY */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              {settings.site_logo ? (
                <img
                  src={settings.site_logo}
                  alt="Logo"
                  className="h-8 w-auto brightness-0 invert"
                />
              ) : (
                <span className="text-2xl font-bold text-white">
                  {settings.site_name || "MY STORE"}
                </span>
              )}
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Chúng tôi cung cấp các sản phẩm chất lượng cao với dịch vụ tận
              tâm. Uy tín tạo nên thương hiệu.
            </p>
            <div className="space-y-2 text-sm">
              {settings.contact_address && (
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-1 text-indigo-400 shrink-0" />
                  <span>{settings.contact_address}</span>
                </div>
              )}
              {settings.contact_email && (
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                  <a
                    href={`mailto:${settings.contact_email}`}
                    className="hover:text-white transition-colors"
                  >
                    {settings.contact_email}
                  </a>
                </div>
              )}
              {settings.contact_phone && (
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-indigo-400 shrink-0" />
                  <a
                    href={`tel:${settings.contact_phone}`}
                    className="hover:text-white transition-colors"
                  >
                    {settings.contact_phone}
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* CỘT 2: LIÊN KẾT NHANH (Lấy từ Menu Footer) */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">
              Liên kết nhanh
            </h3>
            <ul className="space-y-3">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.url}
                    className="text-sm hover:text-indigo-400 transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CỘT 3: CHÍNH SÁCH */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Chính sách</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/chinh-sach-doi-tra"
                  className="text-sm hover:text-indigo-400 transition-colors"
                >
                  Chính sách đổi trả
                </Link>
              </li>
              <li>
                <Link
                  href="/chinh-sach-bao-mat"
                  className="text-sm hover:text-indigo-400 transition-colors"
                >
                  Chính sách bảo mật
                </Link>
              </li>
              <li>
                <Link
                  href="/huong-dan-mua-hang"
                  className="text-sm hover:text-indigo-400 transition-colors"
                >
                  Hướng dẫn mua hàng
                </Link>
              </li>
              <li>
                <Link
                  href="/lien-he"
                  className="text-sm hover:text-indigo-400 transition-colors"
                >
                  Liên hệ hỗ trợ
                </Link>
              </li>
            </ul>
          </div>

          {/* CỘT 4: MẠNG XÃ HỘI & NEWSLETTER */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Kết nối</h3>
            <div className="flex gap-4 mb-6">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-indigo-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-red-600 transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
            <p className="text-sm text-gray-400 mb-3">
              Đăng ký nhận tin khuyến mãi:
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Email của bạn..."
                className="bg-gray-800 border-none text-sm px-4 py-2 rounded-l-md w-full focus:ring-1 focus:ring-indigo-500 outline-none"
              />
              <button className="bg-indigo-600 px-4 py-2 rounded-r-md text-sm font-medium hover:bg-indigo-700 transition-colors">
                Gửi
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>
            &copy; {new Date().getFullYear()}{" "}
            {settings.site_name || "ABC Store"}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
