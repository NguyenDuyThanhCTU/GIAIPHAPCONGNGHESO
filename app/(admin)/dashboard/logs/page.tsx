import prisma from "@/lib/prisma";
import { History, User as UserIcon } from "lucide-react";

export const metadata = { title: "Nhật ký hoạt động" };

// Helper format ngày giờ
function formatDateTime(date: Date) {
  return new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "short",
    timeStyle: "medium",
  }).format(new Date(date));
}

// Helper chọn màu cho Badge dựa trên hành động
function getActionBadge(action: string) {
  let colorClass = "bg-gray-100 text-gray-800"; // Mặc định

  if (action.includes("CREATE")) colorClass = "bg-green-100 text-green-800";
  if (action.includes("UPDATE")) colorClass = "bg-blue-100 text-blue-800";
  if (action.includes("DELETE")) colorClass = "bg-red-100 text-red-800";
  if (action.includes("LOGIN")) colorClass = "bg-purple-100 text-purple-800";

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}
    >
      {action}
    </span>
  );
}

export default async function AuditLogsPage() {
  const logs = await prisma.auditLog.findMany({
    take: 100,
    orderBy: { createdAt: "desc" },
    include: {
      user: {
        select: { name: true, avatar: true, email: true, role: true },
      },
    },
  });

  return (
    <div className="space-y-6">
      {/* Header đơn giản */}
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
          <History className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Nhật ký hệ thống
          </h2>
          <p className="text-sm text-gray-500">
            Xem lại 100 hoạt động gần nhất của các thành viên.
          </p>
        </div>
      </div>

      {/* Bảng Logs */}
      <div className="overflow-hidden bg-white border border-gray-200 rounded-lg shadow-sm">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Thời gian
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Người thực hiện
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Hành động
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Chi tiết
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {logs.map((log: any) => (
              <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                {/* Thời gian */}
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formatDateTime(log.createdAt)}
                </td>

                {/* User */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-8 w-8">
                      {log.user ? (
                        <img
                          className="h-8 w-8 rounded-full border border-gray-200"
                          src={
                            log.user.avatar ||
                            `https://ui-avatars.com/api/?name=${log.user.name}`
                          }
                          alt=""
                        />
                      ) : (
                        <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                          <UserIcon className="w-4 h-4 text-gray-400" />
                        </div>
                      )}
                    </div>
                    <div className="ml-3">
                      <div className="text-sm font-medium text-gray-900">
                        {log.user ? log.user.name : "Unknown User"}
                      </div>
                      <div className="text-xs text-gray-500">
                        {log.user ? log.user.role : ""}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Hành động */}
                <td className="px-6 py-4 whitespace-nowrap">
                  {getActionBadge(log.action)}
                </td>

                {/* Chi tiết */}
                <td
                  className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate"
                  title={log.details || ""}
                >
                  {log.details || (
                    <span className="text-gray-400 italic">Không có mô tả</span>
                  )}
                </td>
              </tr>
            ))}

            {logs.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="px-6 py-12 text-center text-gray-500 italic"
                >
                  Chưa có hoạt động nào được ghi nhận.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer note */}
      <div className="text-center text-xs text-gray-400 pb-4">
        Hệ thống tự động xóa log cũ hơn 30 ngày
      </div>
    </div>
  );
}
