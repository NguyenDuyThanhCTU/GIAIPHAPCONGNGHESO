"use client";

import { useState, useMemo } from "react";
import { Plus, Edit, Search, Filter } from "lucide-react";
import { UserForm } from "./user-form";
import { DeleteUserButton } from "./delete-button";

import { Modal } from "../ui/modal";
import { UserProps } from "@types";

// Helper
function formatDateStr(date: Date | string) {
  return new Intl.DateTimeFormat("vi-VN", { dateStyle: "medium" }).format(
    new Date(date)
  );
}

interface UserManagerProps {
  initialUsers: any[];
  currentUser: UserProps | null; // Nhận thêm currentUser
}

export function UserManager({ initialUsers, currentUser }: UserManagerProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any | null>(null);

  // STATE CHO BỘ LỌC
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("ALL");

  // LOGIC LỌC DỮ LIỆU (Client-side filtering)
  const filteredUsers = useMemo(() => {
    return initialUsers.filter((user) => {
      // 1. Lọc theo Role
      const matchRole = filterRole === "ALL" || user.role === filterRole;

      // 2. Lọc theo Tên hoặc Email
      const searchLower = searchTerm.toLowerCase();
      const matchSearch =
        user.name?.toLowerCase().includes(searchLower) ||
        user.email?.toLowerCase().includes(searchLower) ||
        user.username?.toLowerCase().includes(searchLower);

      return matchRole && matchSearch;
    });
  }, [initialUsers, searchTerm, filterRole]);

  // Check quyền ADMIN
  const isAdmin = currentUser?.role === "ADMIN";

  const handleCreate = () => {
    setSelectedUser(null);
    setIsModalOpen(true);
  };

  const handleEdit = (user: any) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleSuccess = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedUser(null), 300);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Tài khoản quản trị
          </h2>
          <p className="text-sm text-gray-500">Quản lý danh sách nhân viên.</p>
        </div>

        {/* Chỉ Admin mới thấy nút Thêm mới */}
        {isAdmin && (
          <button
            onClick={handleCreate}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Thêm mới
          </button>
        )}
      </div>

      {/* --- KHU VỰC BỘ LỌC (FILTER BAR) --- */}
      <div className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
        {/* Ô Tìm kiếm */}
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Tìm theo tên, email, username..."
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Dropdown Lọc Role */}
        <div className="relative w-full sm:w-48 text-black">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Filter className="h-4 w-4 text-gray-400" />
          </div>
          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="block w-full pl-10 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
          >
            <option value="ALL">Tất cả vai trò</option>
            <option value="ADMIN">Quản trị viên</option>
            <option value="EDITOR">Biên tập viên</option>
          </select>
        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-hidden bg-white border border-gray-200 rounded-lg shadow-sm">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                Thành viên
              </th>
              <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                Vai trò
              </th>
              <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                Ngày tạo
              </th>
              <th className="px-6 py-3 text-xs font-medium tracking-wider text-right text-gray-500 uppercase">
                Hành động
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredUsers.map((user) => {
              // Logic Check Quyền Sửa/Xóa cho từng dòng
              const isMe = currentUser?.id === user.id;
              const canEdit = isAdmin || isMe; // Admin hoặc chính mình
              const canDelete = isAdmin && !isMe; // Admin và không xóa chính mình

              return (
                <tr
                  key={user.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 w-10 h-10">
                        <img
                          className="w-10 h-10 rounded-full border border-gray-100"
                          src={
                            user.avatar ||
                            `https://ui-avatars.com/api/?name=${user.name}`
                          }
                          alt=""
                        />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {user.name}{" "}
                          {isMe && (
                            <span className="text-indigo-600 text-xs">
                              (Bạn)
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-gray-500">
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-0.5 text-xs font-semibold leading-5 rounded-full 
                      ${
                        user.role === "ADMIN"
                          ? "bg-purple-100 text-purple-800"
                          : user.role === "EDITOR"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">
                    {formatDateStr(user.createdAt)}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-3">
                      {/* Nút Sửa: Chỉ hiện nếu có quyền */}
                      {canEdit && (
                        <button
                          className="text-indigo-600 hover:text-indigo-900 transition-colors"
                          title="Sửa thông tin"
                          onClick={() => handleEdit(user)}
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                      )}

                      {/* Nút Xóa: Chỉ hiện nếu là Admin và không phải chính mình */}
                      {canDelete && <DeleteUserButton userId={user.id} />}
                    </div>
                  </td>
                </tr>
              );
            })}

            {filteredUsers.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="px-6 py-12 text-center text-gray-500"
                >
                  Không tìm thấy tài khoản nào phù hợp.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedUser ? "Cập nhật tài khoản" : "Thêm tài khoản mới"}
      >
        <UserForm
          onSuccess={handleSuccess}
          initialData={selectedUser}
          currentUser={currentUser} // Truyền thêm currentUser vào form để disable select Role
        />
      </Modal>
    </div>
  );
}
