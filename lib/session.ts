import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { UserProps } from "@/types";

// 1. Khóa bí mật (Secret Key)
// Trong thực tế, cái này PHẢI lấy từ biến môi trường (.env)
// Nếu không tìm thấy biến môi trường, dùng chuỗi mặc định để dev không bị lỗi
const secretKey =
  process.env.SESSION_SECRET || "ma-bi-mat-mac-dinh-rat-dai-va-kho-doan";
const encodedKey = new TextEncoder().encode(secretKey);

const SESSION_COOKIE_NAME = "admin_session";

// 2. Hàm tạo JWT (Mã hóa payload)
export async function encrypt(payload: any) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d") // Token hết hạn sau 7 ngày
    .sign(encodedKey);
}

// 3. Hàm giải mã JWT (Verify token)
export async function decrypt(session: string | undefined = "") {
  try {
    const { payload } = await jwtVerify(session, encodedKey, {
      algorithms: ["HS256"],
    });
    return payload;
  } catch (error) {
    // Nếu token sai, hết hạn hoặc bị sửa đổi -> trả về null
    return null;
  }
}

// 4. Tạo Session (Lưu vào Cookie)
export async function createSession(user: UserProps) {
  // Chỉ lưu những thông tin cần thiết vào token, KHÔNG lưu password
  const payload = {
    id: user.id,
    username: user.username,
    name: user.name,
    role: user.role,
    avatar: user.avatar,
    email: user.email,
  };

  const token = await encrypt(payload);
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  cookies().set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    expires: expiresAt,
    sameSite: "lax",
    path: "/",
  });
}

// 5. Lấy Session (Đọc từ Cookie & Giải mã)
export async function getSession(): Promise<UserProps | null> {
  const cookie = cookies().get(SESSION_COOKIE_NAME)?.value;

  if (!cookie) return null;

  const session = await decrypt(cookie);

  if (!session) return null;

  // Ép kiểu về User
  return session as unknown as UserProps;
}

// 6. Xóa Session (Logout)
export async function deleteSession() {
  cookies().delete(SESSION_COOKIE_NAME);
}
