"use client";

import { useState, useTransition } from "react";
import { loginAction } from "@/actions/auth";
import { SubmitButton } from "./submit-button";
import { AuthStateProps } from "@/types";

export function LoginForm() {
  const [isPending, startTransition] = useTransition();
  const [state, setState] = useState<AuthStateProps>({
    message: null,
    errors: {},
  });

  // Hàm xử lý khi submit form
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // Chặn reload trang
    const formData = new FormData(event.currentTarget);

    startTransition(async () => {
      // Gọi Server Action
      const result = await loginAction(formData);

      // Nếu có lỗi trả về thì set State để hiển thị
      if (result) {
        setState(result);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Username Input */}
      <div>
        <label
          htmlFor="username"
          className="block text-sm font-medium text-gray-700"
        >
          Tên đăng nhập
        </label>
        <div className="mt-1">
          <input
            id="username"
            name="username"
            type="text"
            required
            className="appearance-none block w-full px-3 py-2 border text-gray-700 border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>
        {state?.errors?.username && (
          <p className="mt-2 text-sm text-red-600">
            {state.errors.username[0]}
          </p>
        )}
      </div>

      {/* Password Input */}
      <div>
        <label
          htmlFor="password"
          className="block text-sm font-medium text-gray-700"
        >
          Mật khẩu
        </label>
        <div className="mt-1">
          <input
            id="password"
            name="password"
            type="password"
            required
            className="appearance-none block text-gray-700 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>
        {state?.errors?.password && (
          <p className="mt-2 text-sm text-red-600">
            {state.errors.password[0]}
          </p>
        )}
      </div>

      {/* Global Error */}
      {state?.message && (
        <div className="rounded-md bg-red-50 p-4 border border-red-200">
          <div className="flex">
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">
                Đăng nhập thất bại
              </h3>
              <div className="mt-2 text-sm text-red-700">
                <p>{state.message}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div>
        {/* Truyền trạng thái loading xuống nút */}
        <SubmitButton isLoading={isPending} />
      </div>
    </form>
  );
}
