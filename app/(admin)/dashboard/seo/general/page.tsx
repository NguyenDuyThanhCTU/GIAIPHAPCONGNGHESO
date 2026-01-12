import prisma from "@/lib/prisma";
import { GeneralSettingsForm } from "@/components/admin/settings/general-form"; // Tái sử dụng form nếu muốn, hoặc viết form riêng
import { SeoGeneralForm } from "@components/admin/seo/seo-general-form";
import { SeoGeneralProps } from "@types";
// Ở đây tôi viết Form riêng cho SEO General để clean code

export const metadata = { title: "Cấu hình SEO Chung" };

export default async function SeoGeneralPage() {
  const settingsList = await prisma.systemSetting.findMany();
  const settings: SeoGeneralProps = settingsList.reduce(
    (acc: any, curr: any) => ({ ...acc, [curr.key]: curr.value }),
    {}
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
          SEO Tổng quan
        </h2>
        <p className="text-sm text-gray-500">
          Quản lý thẻ Meta, Scripts theo dõi và Xác minh chủ sở hữu.
        </p>
      </div>
      <SeoGeneralForm settings={settings} />
    </div>
  );
}
