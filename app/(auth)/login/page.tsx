import { LoginForm } from "@/components/admin/login/login-form";

export const metadata = {
  title: "Đăng nhập | Hệ thống quản trị CMS",
  description: "Trang đăng nhập dành cho quản trị viên",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        {/* Phần Logo/Title tĩnh - Render ngay trên server */}
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          CMS Quản Trị
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Đăng nhập để truy cập hệ thống
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-gray-100">
          {/* Client Component được nhúng vào đây */}
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
