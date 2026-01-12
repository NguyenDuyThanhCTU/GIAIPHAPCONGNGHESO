import prisma from "@/lib/prisma";
import { AboutPageForm } from "@/components/admin/pages/about-form";
import { Info } from "lucide-react";
import { AboutFormProps } from "@types";

export const metadata = { title: "Trang Giới thiệu" };

export default async function AboutPage() {
  // Lấy dữ liệu Settings
  const settingsList = await prisma.systemSetting.findMany();
  const settings: AboutFormProps = settingsList.reduce(
    (acc: any, curr: any) => ({ ...acc, [curr.key]: curr.value }),
    {}
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
          <Info className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Trang Giới thiệu
          </h2>
          <p className="text-sm text-gray-500">
            Chỉnh sửa nội dung trang "Về chúng tôi" (About Us).
          </p>
        </div>
      </div>

      <AboutPageForm settings={settings} />
    </div>
  );
}
