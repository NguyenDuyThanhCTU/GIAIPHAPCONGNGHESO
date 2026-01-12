import { getMenus } from "@/actions/menus";
import { MenuManager } from "@/components/admin/menus/menu-manager";
import { FolderTree } from "lucide-react";

export const metadata = { title: "Quản lý Menu" };

export default async function MenusPage() {
  const menus = await getMenus();

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
          <FolderTree className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Quản lý Menu
          </h2>
          <p className="text-sm text-gray-500">
            Cấu hình thanh điều hướng (Header) và liên kết chân trang (Footer).
          </p>
        </div>
      </div>

      <MenuManager initialMenus={menus} />
    </div>
  );
}
