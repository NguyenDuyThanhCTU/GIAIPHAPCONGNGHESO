import React from "react";

import prisma from "@/lib/prisma";
import { GeneralSettingsForm } from "@/components/admin/settings/general-form";
import { GeneralSettingsProps } from "@types";

export const metadata = { title: "Cài đặt chung cửa hàng" };

const SettingsGeneralPage = async () => {
  // Fetch tất cả settings từ DB
  const settingsList = await prisma.systemSetting.findMany();

  // Biến đổi Array [{key: 'a', value: '1'}] thành Object { a: '1' }
  const settingsMap: GeneralSettingsProps = settingsList.reduce(
    (acc: any, curr: any) => {
      acc[curr.key] = curr.value || "";
      return acc;
    },
    {} as Record<string, string>
  );

  return (
    <div className="space-y-6 pb-20">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
          Thông tin cửa hàng
        </h2>
        <p className="text-sm text-gray-500">
          Cập nhật thông tin doanh nghiệp, logo, liên hệ và mạng xã hội.
        </p>
      </div>

      <GeneralSettingsForm settings={settingsMap} />
    </div>
  );
};

export default SettingsGeneralPage;
