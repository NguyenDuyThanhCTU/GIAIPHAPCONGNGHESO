import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  FileText,
  Image as ImageIcon,
  Settings,
  Globe,
  BarChart3,
  History,
  ShieldAlert,
  Palette,
  Shuffle,
  MessageSquare,
  Star,
  Tag,
  Layers,
  MapPin,
  Copyright,
  Mail,
  ListTree,
  Box,
  Ticket,
} from "lucide-react";

export const adminConfig = {
  modules: {
    ecommerce: true,
    blog: true,
    seo: true,
    marketing: true,
  },
};

export type SidebarItem = {
  title: string;
  href: string;
  icon?: any;
  items?: SidebarItem[]; // Menu con (Cấp 2)
};

export type SidebarGroup = {
  title: string;
  module?: keyof typeof adminConfig.modules;
  menuList: SidebarItem[];
};

// Cấu trúc Menu chi tiết & Đa cấp
export const sidebarNav: SidebarGroup[] = [
  // --- NHÓM 1: DASHBOARD ---
  {
    title: "Tổng quan",
    menuList: [
      {
        title: "Bảng điều khiển",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        title: "Thống kê & Báo cáo",
        href: "/dashboard/analytics",
        icon: BarChart3,
      },
    ],
  },

  // --- NHÓM 2: E-COMMERCE (BÁN HÀNG) ---
  {
    title: "Kinh doanh",
    module: "ecommerce",
    menuList: [
      {
        title: "Đơn hàng",
        href: "/dashboard/orders",
        icon: ShoppingBag,
        items: [
          // Cấp 2
          { title: "Tất cả đơn hàng", href: "/dashboard/orders" },
          { title: "Tạo đơn hàng thủ công", href: "/dashboard/orders/create" },
          { title: "Vận đơn & Giao hàng", href: "/dashboard/orders/shipments" },
          { title: "Hóa đơn & Chứng từ", href: "/dashboard/orders/invoices" },
        ],
      },
      {
        title: "Sản phẩm",
        href: "/dashboard/products",
        icon: Box,
        items: [
          { title: "Danh sách sản phẩm", href: "/dashboard/products" },

          { title: "Thêm mới sản phẩm", href: "/dashboard/products/create" },
          {
            title: "Danh mục sản phẩm",
            href: "/dashboard/products/categories",
          },
          {
            title: "Thuộc tính (Size/Màu)",
            href: "/dashboard/products/attributes",
          }, // Quản lý thuộc tính
          {
            title: "Nhãn hiệu / Thương hiệu",
            href: "/dashboard/products/brands",
          },
          { title: "Quản lý kho hàng", href: "/dashboard/products/inventory" },
        ],
      },
      {
        title: "Khuyến mãi",
        href: "/dashboard/marketing",
        icon: Ticket,
        items: [
          {
            title: "Mã giảm giá (Coupon)",
            href: "/dashboard/marketing/coupons",
          },
          {
            title: "Chương trình Flash Sale",
            href: "/dashboard/marketing/flash-sale",
          },
        ],
      },
      {
        title: "Phản hồi khách hàng",
        href: "/dashboard/feedback",
        icon: Star,
        items: [
          { title: "Đánh giá sản phẩm", href: "/dashboard/feedback/reviews" },
          { title: "Bình luận sản phẩm", href: "/dashboard/feedback/comments" },
        ],
      },
    ],
  },

  // --- NHÓM 3: CONTENT (NỘI DUNG) ---
  {
    title: "Nội dung Website",
    module: "blog",
    menuList: [
      {
        title: "Tin tức / Blog",
        href: "/dashboard/posts",
        icon: FileText,
        items: [
          { title: "Tất cả bài viết", href: "/dashboard/posts" },
          { title: "Viết bài mới", href: "/dashboard/posts/create" },
          { title: "Chuyên mục tin tức", href: "/dashboard/posts/categories" }, // Danh mục tin
          { title: "Thẻ bài viết (Tags)", href: "/dashboard/posts/tags" }, // Quản lý Tag
        ],
      },
      {
        title: "Trang tĩnh (Pages)",
        href: "/dashboard/pages",
        icon: Layers,
        items: [
          { title: "Trang Giới thiệu", href: "/dashboard/pages/about" }, // Edit cứng
          { title: "Trang Liên hệ", href: "/dashboard/pages/contact" },
          { title: "Chính sách & Điều khoản", href: "/dashboard/pages/policy" },
        ],
      },
      {
        title: "Media & Thư viện",
        href: "/dashboard/media",
        icon: ImageIcon,
      },
      {
        title: "Khách hàng nhận xét",
        href: "/dashboard/testimonials",
        icon: MessageSquare, // Testimonials (Dịch vụ)
      },
    ],
  },

  // --- NHÓM 4: GIAO DIỆN & CẤU HÌNH ---
  {
    title: "Cấu hình & Giao diện",
    menuList: [
      {
        title: "Giao diện (Theme)",
        href: "/dashboard/appearance",
        icon: Palette,
        items: [
          {
            title: "Menu Header",
            href: "/dashboard/appearance/header",
          },
          {
            title: "Widget Footer",
            href: "/dashboard/appearance/footer",
          },
          { title: "Banner & Slider", href: "/dashboard/appearance/sliders" },
        ],
      },
      {
        title: "SEO & Marketing",
        href: "/dashboard/seo",
        icon: Globe,

        items: [
          { title: "Cấu hình SEO chung", href: "/dashboard/seo/general" },
          { title: "Robots.txt & Sitemap", href: "/dashboard/seo/files" },
          {
            title: "Chuyển hướng (Redirects)",
            href: "/dashboard/seo/redirects",
          },
        ],
      },
      {
        title: "Cài đặt hệ thống",
        href: "/dashboard/settings",
        icon: Settings,
        items: [
          { title: "Thông tin cửa hàng", href: "/dashboard/settings/general" },
          { title: "Tài khoản Admin", href: "/dashboard/users" },
          { title: "Nhật ký hoạt động", href: "/dashboard/logs" },
        ],
      },
    ],
  },
];
