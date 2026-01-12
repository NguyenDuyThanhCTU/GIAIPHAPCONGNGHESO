"use client";

import { createUser, updateUser, UserFormState } from "@/actions/users";
import { UserProps } from "@types";
import { useState, useTransition, useEffect } from "react";
// Định nghĩa kiểu dữ liệu User cơ bản để hứng initialData

interface UserFormProps {
  onSuccess: () => void;
  initialData?: any;
  currentUser?: UserProps | null; // Nhận thêm prop này
}

export function UserForm({
  onSuccess,
  initialData,
  currentUser,
}: UserFormProps) {
  const [isPending, startTransition] = useTransition();
  const [state, setState] = useState<UserFormState>({
    message: null,
    errors: {},
  });

  // Reset state lỗi khi mở form mới
  useEffect(() => {
    setState({ message: null, errors: {} });
  }, [initialData]);
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    // Nếu đang sửa, cần append thêm ID vào formData để server biết sửa ai
    if (initialData?.id) {
      formData.append("id", initialData.id);
    }

    startTransition(async () => {
      let res;
      if (initialData) {
        // Gọi Action Update
        res = await updateUser(formData);
      } else {
        // Gọi Action Create
        res = await createUser(formData);
      }

      if (res.success) {
        onSuccess();
      } else {
        setState(res);
      }
    });
  };
  const isAdmin = currentUser?.role === "ADMIN";
  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-gray-700">
      {state?.message && !state.success && (
        <div className="p-3 text-sm text-red-600 bg-red-50 rounded-md border border-red-200">
          {state.message}
        </div>
      )}

      {/* Tên hiển thị */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Tên hiển thị
        </label>
        <input
          name="name"
          type="text"
          defaultValue={initialData?.name} // Điền dữ liệu cũ
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm focus:ring-indigo-500 focus:border-indigo-500"
        />
        {state?.errors?.name && (
          <p className="text-red-500 text-xs mt-1">{state.errors.name[0]}</p>
        )}
      </div>

      {/* Username */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Username
        </label>
        <input
          name="username"
          type="text"
          defaultValue={initialData?.username}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm focus:ring-indigo-500 focus:border-indigo-500"
        />
        {state?.errors?.username && (
          <p className="text-red-500 text-xs mt-1">
            {state.errors.username[0]}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Email</label>
        <input
          name="email"
          type="email"
          defaultValue={initialData?.email}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm focus:ring-indigo-500 focus:border-indigo-500"
        />
        {state?.errors?.email && (
          <p className="text-red-500 text-xs mt-1">{state.errors.email[0]}</p>
        )}
      </div>

      {/* Password */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Mật khẩu{" "}
          {initialData && (
            <span className="text-gray-400 font-normal text-xs">
              (Bỏ trống nếu không đổi)
            </span>
          )}
        </label>
        <input
          name="password"
          type="password"
          // Không set defaultValue cho password vì lý do bảo mật
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm focus:ring-indigo-500 focus:border-indigo-500"
        />
        {state?.errors?.password && (
          <p className="text-red-500 text-xs mt-1">
            {state.errors.password[0]}
          </p>
        )}
      </div>

      {/* Vai trò */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Vai trò
        </label>
        <select
          name="role"
          defaultValue={initialData?.role} // Default value
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md sm:text-sm focus:ring-indigo-500 focus:border-indigo-500 bg-white"
        >
          <option value="EDITOR">Biên tập viên (Editor)</option>
          <option value="ADMIN">Quản trị viên (Admin)</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Vai trò
        </label>
        <select
          name="role"
          defaultValue={initialData?.role}
          disabled={!isAdmin} // <--- Disable nếu không phải Admin
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md sm:text-sm focus:ring-indigo-500 focus:border-indigo-500 bg-white disabled:bg-gray-100 disabled:text-gray-500"
        >
          <option value="EDITOR">Biên tập viên (Editor)</option>
          <option value="ADMIN">Quản trị viên (Admin)</option>
        </select>
        {!isAdmin && (
          <p className="text-xs text-gray-500 mt-1">
            Bạn không có quyền thay đổi vai trò.
          </p>
        )}
      </div>
      <div className="flex justify-end pt-4 gap-3">
        <button
          type="button"
          onClick={onSuccess}
          className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-50"
        >
          Hủy
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-2"
        >
          {isPending && (
            <svg
              className="animate-spin h-4 w-4 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
          )}
          {isPending ? "Đang xử lý..." : initialData ? "Cập nhật" : "Tạo mới"}
        </button>
      </div>
    </form>
  );
}
