// app/(admin)/dashboard/media/page.tsx

import { getMediaLibrary } from "@/actions/media";
import { MediaManager } from "@/components/admin/media/media-manager";
import { HardDrive } from "lucide-react";

export const metadata = { title: "Quản lý hình ảnh" };

export default async function MediaPage({
  searchParams,
}: {
  searchParams: { page?: string; search?: string; type?: string };
}) {
  const page = Number(searchParams.page) || 1;
  const search = searchParams.search || "";
  const type = searchParams.type || "all";

  // Lấy dữ liệu từ Server Action
  // Lưu ý: getMediaLibrary cần trả về { files, total, usage, limit }
  const { files, total, usage, limit } = await getMediaLibrary(
    page,
    24,
    type,
    search
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
          <HardDrive className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Quản lý Media
          </h2>
          <p className="text-sm text-gray-500">
            Lưu trữ và quản lý hình ảnh, video của hệ thống.
          </p>
        </div>
      </div>

      {/* Truyền Props đầy đủ xuống Client Component */}
      <MediaManager
        initialFiles={files as any}
        totalFiles={total}
        initialPage={page}
        initialUsage={usage}
        initialLimit={limit}
      />
    </div>
  );
}
