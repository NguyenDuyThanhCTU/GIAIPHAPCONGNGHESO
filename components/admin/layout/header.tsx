"use client";

import { UserProps } from "@/types";
import { Menu, ExternalLink, Bell } from "lucide-react";
import Link from "next/link";

interface HeaderProps {
  user: UserProps;
  onMenuClick: () => void; // Nhận hàm toggle từ cha
}

export function AdminHeader({ user, onMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-6 bg-white border-b border-gray-200 shadow-sm">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick} // Gọi hàm toggle khi click
          className="p-2 text-gray-500 rounded-lg lg:hidden hover:bg-gray-100"
        >
          <Menu className="w-6 h-6" />
        </button>

        <h1 className="text-lg font-semibold text-gray-800 hidden sm:block">
          Quản trị hệ thống
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          <span className="hidden sm:inline">Xem Website</span>
        </Link>

        <button className="relative p-2 text-gray-500 rounded-full hover:bg-gray-100">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>
      </div>
    </header>
  );
}
