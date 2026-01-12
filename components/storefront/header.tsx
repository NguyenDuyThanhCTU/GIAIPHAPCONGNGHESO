"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import {
  Search,
  ShoppingBag,
  User,
  Menu as MenuIcon,
  X,
  ChevronDown,
} from "lucide-react";
import { usePathname } from "next/navigation";

interface HeaderProps {
  settings: Record<string, string>; // Dữ liệu cấu hình
  menuItems: any[]; // Dữ liệu menu
}

export function Header({ settings, menuItems }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // Hiệu ứng đổi màu header khi cuộn
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Đóng menu mobile khi chuyển trang
  useEffect(() => setIsMobileMenuOpen(false), [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-md py-3"
          : "bg-white/95 backdrop-blur-sm py-4 border-b border-gray-100"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* 1. LOGO */}
          <Link href="/" className="flex items-center gap-2">
            {settings.site_logo ? (
              <img
                src={settings.site_logo}
                alt={settings.site_name}
                className="h-10 w-auto object-contain"
              />
            ) : (
              <span className="text-2xl font-bold text-indigo-600">
                {settings.site_name || "MY STORE"}
              </span>
            )}
          </Link>

          {/* 2. DESKTOP MENU */}
          <nav className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <div key={item.id} className="relative group">
                <Link
                  href={item.url}
                  target={item.target}
                  className={`flex items-center gap-1 text-sm font-medium hover:text-indigo-600 transition-colors ${
                    pathname === item.url ? "text-indigo-600" : "text-gray-700"
                  }`}
                >
                  {item.title}
                  {item.children.length > 0 && (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </Link>

                {/* Dropdown Menu */}
                {item.children.length > 0 && (
                  <div className="absolute top-full left-0 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                    <div className="bg-white rounded-lg shadow-xl border border-gray-100 p-2 min-w-[200px]">
                      {item.children.map((child: any) => (
                        <Link
                          key={child.id}
                          href={child.url}
                          target={child.target}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-md"
                        >
                          {child.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* 3. ICONS ACTION */}
          <div className="flex items-center gap-4">
            <button className="text-gray-600 hover:text-indigo-600">
              <Search className="w-5 h-5" />
            </button>
            <Link
              href="/cart"
              className="text-gray-600 hover:text-indigo-600 relative"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </Link>
            <Link
              href="/login"
              className="hidden sm:block text-gray-600 hover:text-indigo-600"
            >
              <User className="w-5 h-5" />
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-600"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <MenuIcon className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 4. MOBILE MENU (Drawer) */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-xl h-[calc(100vh-64px)] overflow-y-auto">
          <div className="p-4 space-y-4">
            {menuItems.map((item) => (
              <div key={item.id}>
                {item.children.length === 0 ? (
                  <Link
                    href={item.url}
                    className="block py-2 text-lg font-medium text-gray-800 border-b border-gray-100"
                  >
                    {item.title}
                  </Link>
                ) : (
                  <div className="py-2 border-b border-gray-100">
                    <div className="font-medium text-lg text-gray-800 mb-2">
                      {item.title}
                    </div>
                    <div className="pl-4 space-y-2 border-l-2 border-indigo-100">
                      {item.children.map((child: any) => (
                        <Link
                          key={child.id}
                          href={child.url}
                          className="block text-gray-600 py-1"
                        >
                          {child.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 flex gap-4 justify-center border-t border-gray-100">
              <Link
                href="/login"
                className="px-6 py-2 bg-indigo-600 text-white rounded-full text-sm font-bold"
              >
                Đăng nhập
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
