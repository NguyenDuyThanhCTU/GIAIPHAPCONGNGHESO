import prisma from "@/lib/prisma";
import { getMenus } from "@/actions/menus";
import { LayoutTemplate } from "lucide-react";
import { FooterSettingsForm } from "@components/admin/menus/footer-form";

export const metadata = { title: "Cấu hình Footer" };

export default async function FooterPage() {
  // 1. Lấy Settings
  const settingsList = await prisma.systemSetting.findMany();
  const settings = settingsList.reduce(
    (acc: any, curr: any) => ({ ...acc, [curr.key]: curr.value }),
    {}
  );

  const menus = await getMenus();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
          <LayoutTemplate className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Cấu hình Footer (Chân trang)
          </h2>
          <p className="text-sm text-gray-500">
            Tùy chỉnh nội dung hiển thị ở 4 cột chân trang.
          </p>
        </div>
      </div>

      <FooterSettingsForm settings={settings} menus={menus} />
    </div>
  );
}
