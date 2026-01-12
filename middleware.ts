import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { decrypt } from "@/lib/session"; // Import hàm decrypt vừa viết

// 1. Định nghĩa các route cần bảo vệ
const PROTECTED_ROUTES = ["/dashboard"];
const PUBLIC_ROUTES = ["/login"];

export async function middleware(request: NextRequest) {
  // Lấy cookie từ request
  const cookie = request.cookies.get("admin_session")?.value;

  // Giải mã session (nếu cookie fake hoặc hết hạn -> session sẽ là null)
  const session = await decrypt(cookie);

  const { pathname } = request.nextUrl;

  // 2. Logic bảo vệ Route
  // Nếu đang vào trang Dashboard mà không có session hợp lệ -> Đá về Login
  if (pathname.startsWith("/dashboard") && !session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Nếu đã Login (session hợp lệ) mà cố vào trang Login -> Đá về Dashboard
  if (pathname === "/login" && session) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
