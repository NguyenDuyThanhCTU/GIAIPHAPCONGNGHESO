"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserProps } from "@/types";
import { cn } from "@/lib/utils";
import { adminConfig, sidebarNav, SidebarItem } from "@/config/admin.config";
import { LogOut, ChevronDown, ChevronRight, Dot } from "lucide-react";
import { logoutAction } from "@/actions/auth";

interface SidebarProps {
  user: UserProps;
  isOpen: boolean;
  onClose: () => void;
}

// COMPONENT CON: Render từng mục Menu (Có khả năng đệ quy/dropdown)
function SidebarMenuItem({
  item,
  isActivePath,
  onClose,
}: {
  item: SidebarItem;
  isActivePath: (href: string) => boolean;
  onClose: () => void;
}) {
  // State mở/đóng menu con
  // Mặc định mở nếu đường dẫn hiện tại nằm trong menu con này
  const isChildrenActive = item.items?.some((sub) => isActivePath(sub.href));
  const [isExpanded, setIsExpanded] = useState(isChildrenActive);

  const Icon = item.icon;
  const hasChildren = item.items && item.items.length > 0;
  const active = isActivePath(item.href);

  // Xử lý click
  const handleClick = () => {
    if (hasChildren) {
      setIsExpanded(!isExpanded); // Toggle dropdown
    } else {
      onClose(); // Nếu là link thường thì đóng sidebar mobile
    }
  };

  return (
    <div className="mb-1">
      {hasChildren ? (
        // TRƯỜNG HỢP 1: CÓ MENU CON (Dạng Accordion Button)
        <button
          onClick={handleClick}
          className={cn(
            "flex w-full items-center justify-between px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200",
            active || isChildrenActive
              ? "text-indigo-700 bg-indigo-50/50"
              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          )}
        >
          <div className="flex items-center gap-3">
            {Icon && (
              <Icon
                className={cn(
                  "w-5 h-5",
                  active || isChildrenActive
                    ? "text-indigo-600"
                    : "text-gray-400"
                )}
              />
            )}
            <span>{item.title}</span>
          </div>
          {isExpanded ? (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronRight className="w-4 h-4 text-gray-400" />
          )}
        </button>
      ) : (
        // TRƯỜNG HỢP 2: LINK THƯỜNG (Không có con)
        <Link
          href={item.href}
          onClick={handleClick}
          className={cn(
            "flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-lg transition-colors",
            active
              ? "bg-indigo-50 text-indigo-700 shadow-sm ring-1 ring-indigo-200"
              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          )}
        >
          {Icon && (
            <Icon
              className={cn(
                "w-5 h-5",
                active ? "text-indigo-600" : "text-gray-400"
              )}
            />
          )}
          <span>{item.title}</span>
        </Link>
      )}

      {/* RENDER MENU CON (SUB-MENU) */}
      {hasChildren && isExpanded && (
        <div className="mt-1 ml-4 border-l border-gray-200 pl-2 space-y-1">
          {item.items!.map((subItem) => {
            const isSubActive = isActivePath(subItem.href);
            return (
              <Link
                key={subItem.href}
                href={subItem.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 text-sm rounded-md transition-colors",
                  isSubActive
                    ? "text-indigo-700 bg-indigo-50 font-medium"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                )}
              >
                {/* Dùng icon chấm tròn hoặc icon riêng nếu có */}
                <Dot
                  className={cn(
                    "w-4 h-4",
                    isSubActive ? "text-indigo-600" : "text-gray-300"
                  )}
                />
                {subItem.title}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

// COMPONENT CHÍNH: AdminSidebar
export function AdminSidebar({ user, isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  // Hàm kiểm tra active chính xác
  const isActivePath = (href: string) => {
    if (href === "/dashboard") return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-gray-900/50 backdrop-blur-sm transition-opacity lg:hidden",
          isOpen ? "opacity-100 block" : "opacity-0 hidden pointer-events-none"
        )}
        onClick={onClose}
      />

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 flex flex-col h-screen",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex-shrink-0 flex items-center justify-center h-16 border-b border-gray-100 bg-gray-50/50">
          <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
            CMS Admin
          </span>
        </div>

        <div className="flex-shrink-0 p-4 border-b border-gray-100">
          <div className="flex items-center gap-3 p-2 rounded-lg bg-gray-50 border border-gray-100">
            <img
              src={
                user.avatar || `https://ui-avatars.com/api/?name=${user.name}`
              }
              className="w-10 h-10 rounded-full border border-gray-200"
              alt="Avatar"
            />
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-gray-700 truncate">
                {user.name}
              </p>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <p className="text-xs text-gray-500 capitalize">{user.role}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin scrollbar-thumb-gray-200">
          {sidebarNav.map((group, index) => {
            // Kiểm tra xem module của nhóm này có được bật không
            if (group.module && !adminConfig.modules[group.module]) return null;

            return (
              <div key={index}>
                <h3 className="mb-2 px-4 text-xs font-bold text-gray-400 uppercase tracking-wider">
                  {group.title}
                </h3>
                <nav>
                  {group.menuList.map((item) => (
                    <SidebarMenuItem
                      key={item.title}
                      item={item}
                      isActivePath={isActivePath}
                      onClose={onClose}
                    />
                  ))}
                </nav>
              </div>
            );
          })}
        </div>

        <div className="flex-shrink-0 p-4 border-t border-gray-100 bg-white">
          <form action={logoutAction}>
            <button className="flex w-full items-center gap-3 px-4 py-2 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 transition-colors">
              <LogOut className="w-5 h-5" />
              Đăng xuất
            </button>
          </form>
        </div>
      </aside>
    </>
  );
}
