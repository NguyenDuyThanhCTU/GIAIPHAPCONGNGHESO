"use client";

import { useState, useTransition } from "react";
import { createRedirect, deleteRedirect } from "@/actions/redirects";
import { Trash2, Plus, ArrowRight } from "lucide-react";
import { Modal } from "../ui/modal";
import { SeoRedirectProps } from "@types";

export function RedirectManager({
  redirects,
}: {
  redirects: SeoRedirectProps[];
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const res = await createRedirect(formData);
      if (res.success) setIsModalOpen(false);
      else alert(res.message);
    });
  };

  const handleDelete = (id: string) => {
    if (confirm("Xóa chuyển hướng này?")) {
      startTransition(async () => {
        await deleteRedirect(id);
      });
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-medium text-gray-900">
          Danh sách chuyển hướng ({redirects.length})
        </h3>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-md text-sm hover:bg-indigo-700"
        >
          <Plus className="w-4 h-4" /> Thêm mới
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Nguồn (Từ)
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"></th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Đích (Đến)
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Loại
              </th>
              <th className="px-6 py-3 text-right"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {redirects.map((r) => (
              <tr key={r.id}>
                <td className="px-6 py-4 text-sm text-gray-900">{r.source}</td>
                <td className="px-6 py-4">
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {r.destination}
                </td>
                <td className="px-6 py-4 text-sm">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-bold">
                    {r.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => handleDelete(r.id)}
                    disabled={isPending}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {redirects.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                  Chưa có chuyển hướng nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Thêm Mới */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Thêm chuyển hướng"
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Link nguồn (Cũ)
            </label>
            <input
              name="source"
              placeholder="/bai-viet-cu"
              required
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Link đích (Mới)
            </label>
            <input
              name="destination"
              placeholder="/bai-viet-moi"
              required
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Loại chuyển hướng
            </label>
            <select
              name="type"
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 bg-white"
            >
              <option value="301">301 - Vĩnh viễn (Khuyên dùng)</option>
              <option value="302">302 - Tạm thời</option>
            </select>
          </div>
          <div className="flex justify-end pt-4">
            <button
              disabled={isPending}
              className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
            >
              Lưu lại
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
