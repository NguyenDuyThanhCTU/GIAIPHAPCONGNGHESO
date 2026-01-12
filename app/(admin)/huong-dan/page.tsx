"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  FileText,
  Ticket,
  Truck,
  ChevronRight,
  BookOpen,
  FileWarning,
} from "lucide-react";

// Import các component nội dung đã tách
import {
  GuideOverview,
  GuideProduct,
  GuideOrder,
  GuideMarketing,
  GuideBlog,
  GuideCustomer,
  GuideNote,
} from "@/components/admin/guide/section-contents";

// Cấu hình danh sách mục lục và mapping component tương ứng
const guideSections = [
  {
    id: "tong-quan",
    title: "1. Tổng quan & Đăng nhập",
    icon: LayoutDashboard,
    component: <GuideOverview />,
  },
  {
    id: "san-pham",
    title: "2. Quản lý Sản phẩm",
    icon: ShoppingBag,
    component: <GuideProduct />,
  },
  {
    id: "don-hang",
    title: "3. Xử lý Đơn hàng (Quan trọng)",
    icon: Truck,
    component: <GuideOrder />,
  },
  {
    id: "khuyen-mai",
    title: "4. Tạo Mã giảm giá & Flash Sale",
    icon: Ticket,
    component: <GuideMarketing />,
  },
  {
    id: "bai-viet",
    title: "5. Viết bài Blog/Tin tức",
    icon: FileText,
    component: <GuideBlog />,
  },
  {
    id: "khach-hang",
    title: "6. Phản hồi khách hàng",
    icon: Users,
    component: <GuideCustomer />,
  },
  {
    id: "luu-y",
    title: "7. Lưu ý quan trọng",
    icon: FileWarning,
    component: <GuideNote />,
  },
];

export default function GuidePage() {
  const [activeSection, setActiveSection] = useState(guideSections[0].id);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      {/* Header Trang */}
      <div className="flex items-center gap-3 border-b border-gray-200 pb-6">
        <div className="p-3 bg-teal-100 rounded-xl text-teal-700">
          <BookOpen className="w-8 h-8" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Hướng dẫn sử dụng
          </h1>
          <p className="text-gray-500 mt-1">
            Tài liệu dành cho quản trị viên và nhân viên vận hành.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* SIDEBAR MỤC LỤC (Sticky) */}
        <div className="lg:col-span-1 sticky top-6 z-10">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-4 bg-gray-50 border-b border-gray-100 font-semibold text-gray-700">
              Mục lục
            </div>
            <nav className="flex flex-col p-2">
              {guideSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left ${
                    activeSection === section.id
                      ? "bg-teal-50 text-teal-700"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <section.icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{section.title}</span>
                  {activeSection === section.id && (
                    <ChevronRight className="w-4 h-4 ml-auto" />
                  )}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* NỘI DUNG CHÍNH */}
        <div className="lg:col-span-3 space-y-10">
          {guideSections.map((section) => (
            <div
              key={section.id}
              id={section.id}
              className="bg-white rounded-xl border border-gray-200 shadow-sm scroll-mt-24"
            >
              <div className="p-6 border-b border-gray-100 flex items-center gap-3 bg-gray-50 rounded-t-xl">
                <section.icon className="w-6 h-6 text-teal-600" />
                <h2 className="text-xl font-bold text-gray-900">
                  {section.title}
                </h2>
              </div>
              <div className="p-6 md:p-8 text-gray-800 leading-relaxed text-base">
                {/* Render Component nội dung tại đây */}
                {section.component}
              </div>
            </div>
          ))}

          {/* Footer nhỏ */}
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-8 text-white text-center">
            <h3 className="text-2xl font-bold mb-2">Cần hỗ trợ thêm?</h3>
            <p className="opacity-90 mb-6">
              Nếu bạn gặp lỗi kỹ thuật hoặc cần nâng cấp chức năng, hãy liên hệ
              đội ngũ IT.
            </p>
            <a
              href="mailto:support@example.com"
              className="px-6 py-3 bg-white text-indigo-600 font-bold rounded-full hover:bg-gray-100 transition-colors"
            >
              Gửi yêu cầu hỗ trợ
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
