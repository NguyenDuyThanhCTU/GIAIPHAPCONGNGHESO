import prisma from "@/lib/prisma";
import { PolicyPageForm } from "@/components/admin/pages/policy-form";
import { ShieldCheck } from "lucide-react";
import { PolicyFormProps } from "@types";

export const metadata = { title: "Chính sách & Điều khoản" };

export default async function PolicyPage() {
  const settingsList = await prisma.systemSetting.findMany();
  const settings: PolicyFormProps = settingsList.reduce(
    (acc: any, curr: any) => ({ ...acc, [curr.key]: curr.value }),
    {}
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Chính sách & Điều khoản
          </h2>
          <p className="text-sm text-gray-500">
            Soạn thảo các văn bản pháp lý, quy định vận chuyển và đổi trả.
          </p>
        </div>
      </div>

      <PolicyPageForm settings={settings} />
    </div>
  );
}
