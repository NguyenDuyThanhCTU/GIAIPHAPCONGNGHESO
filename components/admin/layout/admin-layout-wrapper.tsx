"use client";

import { useState } from "react";

import { AdminSidebar } from "./sidebar";
import { AdminHeader } from "./header";
import { UserProps } from "@types";

interface AdminLayoutWrapperProps {
  children: React.ReactNode;
  user: UserProps;
}

export function AdminLayoutWrapper({
  children,
  user,
}: AdminLayoutWrapperProps) {
  // State quản lý đóng mở sidebar nằm ở đây
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">
      {/* Truyền state và hàm đóng xuống Sidebar */}
      <AdminSidebar
        user={user}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
        {/* Truyền hàm toggle xuống Header */}
        <AdminHeader
          user={user}
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        />

        <main className="w-full grow p-6 text-black">{children}</main>
      </div>
    </div>
  );
}
