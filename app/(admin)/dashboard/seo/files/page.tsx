import prisma from "@/lib/prisma";
import { SeoFilesForm } from "@/components/admin/seo/seo-files-form";
import { SeoFilesProps } from "@types";

export const metadata = { title: "Cấu hình File SEO" };

export default async function SeoFilesPage() {
  const settingsList = await prisma.systemSetting.findMany();
  const settings: SeoFilesProps = settingsList.reduce(
    (acc: any, curr: any) => ({ ...acc, [curr.key]: curr.value }),
    {}
  );

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight text-gray-900">
        Robots.txt & Sitemap
      </h2>
      <SeoFilesForm settings={settings} />
    </div>
  );
}
