import prisma from "@/lib/prisma";
import { ContactPageForm } from "@/components/admin/pages/contact-form";
import { MapPin } from "lucide-react";
import { ContactFormProps } from "@types";

export const metadata = { title: "Trang Liên hệ" };

export default async function ContactPage() {
  const settingsList = await prisma.systemSetting.findMany();
  const settings: ContactFormProps = settingsList.reduce(
    (acc: any, curr: any) => ({ ...acc, [curr.key]: curr.value }),
    {}
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
          <MapPin className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Trang Liên hệ
          </h2>
          <p className="text-sm text-gray-500">
            Cấu hình bản đồ, thông tin liên lạc và form nhận tin nhắn.
          </p>
        </div>
      </div>

      <ContactPageForm settings={settings} />
    </div>
  );
}
