"use client";

import { updateSettings } from "@/actions/settings";
import { useState, useTransition } from "react";
import {
  Save,
  Shield,
  Truck,
  RefreshCcw,
  FileText,
  CreditCard,
} from "lucide-react";
import dynamic from "next/dynamic";

// Import CKEditor
const CKEditorInput = dynamic(
  () => import("@/components/admin/ui/ckeditor-input"),
  {
    ssr: false,
    loading: () => (
      <div className="h-[400px] bg-gray-50 animate-pulse rounded-md border border-gray-200"></div>
    ),
  }
);

interface PolicyFormProps {
  settings: Record<string, string>;
}

// Định nghĩa danh sách các tab chính sách
const POLICIES = [
  {
    id: "privacy",
    label: "Chính sách bảo mật",
    key: "policy_privacy",
    icon: Shield,
  },
  {
    id: "terms",
    label: "Điều khoản dịch vụ",
    key: "policy_terms",
    icon: FileText,
  },
  {
    id: "shipping",
    label: "Chính sách vận chuyển",
    key: "policy_shipping",
    icon: Truck,
  },
  {
    id: "refund",
    label: "Chính sách đổi trả",
    key: "policy_refund",
    icon: RefreshCcw,
  },
  {
    id: "payment",
    label: "Hướng dẫn thanh toán",
    key: "policy_payment",
    icon: CreditCard,
  },
];

export function PolicyPageForm({ settings }: PolicyFormProps) {
  const [isPending, startTransition] = useTransition();
  const [activeTab, setActiveTab] = useState(POLICIES[0].id);
  const [message, setMessage] = useState<string | null>(null);

  // State lưu trữ nội dung của TẤT CẢ các chính sách
  // Khởi tạo giá trị từ settings hoặc rỗng
  const [contents, setContents] = useState<Record<string, string>>(() => {
    const initialData: Record<string, string> = {};
    POLICIES.forEach((p) => {
      initialData[p.key] = settings[p.key] || "";
    });
    return initialData;
  });

  const handleEditorChange = (data: string) => {
    // Tìm key của tab đang active
    const currentPolicy = POLICIES.find((p) => p.id === activeTab);
    if (currentPolicy) {
      setContents((prev) => ({
        ...prev,
        [currentPolicy.key]: data,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      await updateSettings(formData);
      setMessage("Đã lưu toàn bộ chính sách!");
      setTimeout(() => setMessage(null), 3000);
    });
  };

  // Lấy config của tab hiện tại
  const activePolicy = POLICIES.find((p) => p.id === activeTab)!;

  return (
    <form onSubmit={handleSubmit} className="space-y-6 pb-20">
      {/* Toast Notification */}
      {message && (
        <div className="fixed top-4 right-4 z-50 px-4 py-3 bg-green-50 text-green-800 rounded-md shadow-lg border border-green-200 animate-in slide-in-from-top-5">
          {message}
        </div>
      )}

      {/* 1. THANH TABS CHUYỂN ĐỔI */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="border-b border-gray-200 overflow-x-auto">
          <nav className="flex min-w-max" aria-label="Tabs">
            {POLICIES.map((policy) => {
              const Icon = policy.icon;
              const isActive = activeTab === policy.id;
              return (
                <button
                  key={policy.id}
                  type="button"
                  onClick={() => setActiveTab(policy.id)}
                  className={`flex items-center gap-2 py-4 px-6 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                    isActive
                      ? "border-indigo-500 text-indigo-600 bg-indigo-50/50"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? "text-indigo-600" : "text-gray-400"
                    }`}
                  />
                  {policy.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* 2. KHU VỰC SOẠN THẢO */}
        <div className="p-6">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-gray-900">
              {activePolicy.label}
            </h3>
            <p className="text-sm text-gray-500">
              Soạn thảo nội dung chi tiết cho trang{" "}
              {activePolicy.label.toLowerCase()}.
            </p>
          </div>

          <div className="prose max-w-none">
            {/* Key giúp React nhận biết đây là instance mới khi đổi tab -> Reset Editor đúng cách */}
            <CKEditorInput
              key={activeTab}
              initialData={contents[activePolicy.key]}
              onChange={handleEditorChange}
            />
          </div>
        </div>
      </div>

      {/* 3. HIDDEN INPUTS (Quan trọng) */}
      {/* Chúng ta cần render các input ẩn chứa dữ liệu của TẤT CẢ các tab để khi submit form, toàn bộ dữ liệu được gửi đi, không chỉ tab đang mở */}
      {POLICIES.map((policy) => (
        <input
          key={policy.key}
          type="hidden"
          name={policy.key}
          value={contents[policy.key]}
        />
      ))}

      {/* ACTION BUTTON */}
      <div className="fixed bottom-0 right-0 left-0 sm:left-64 bg-white/80 backdrop-blur-md p-4 border-t border-gray-200 flex justify-end gap-3 z-40">
        <button
          type="button"
          className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
          onClick={() => window.location.reload()}
        >
          Hủy thay đổi
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all disabled:opacity-50"
        >
          {isPending ? (
            "Đang lưu..."
          ) : (
            <>
              <Save className="w-4 h-4" /> Lưu tất cả
            </>
          )}
        </button>
      </div>
    </form>
  );
}
