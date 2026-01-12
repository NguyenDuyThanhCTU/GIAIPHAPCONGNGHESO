"use client";

import { trackVisit } from "@/actions/analytics-traffic";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function AnalyticsTracker() {
  const pathname = usePathname();

  useEffect(() => {
    // 1. Tạo hoặc lấy Session ID từ localStorage
    let sessionId = localStorage.getItem("session_id");
    if (!sessionId) {
      sessionId =
        Math.random().toString(36).substring(2) + Date.now().toString(36);
      localStorage.setItem("session_id", sessionId);
    }

    // 2. Gọi Server Action để tracking
    trackVisit(pathname, sessionId);
  }, [pathname]); // Chạy lại mỗi khi đổi trang (pathname thay đổi)

  return null; // Component này không hiển thị gì cả
}
