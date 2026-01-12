import { getRedirects } from "@/actions/redirects";
import { RedirectManager } from "@/components/admin/seo/redirect-manager";
import { SeoRedirectProps } from "@types";

export const metadata = { title: "Quản lý chuyển hướng" };

export default async function SeoRedirectsPage() {
  const redirects: SeoRedirectProps[] = await getRedirects();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
          Quản lý Chuyển hướng (Redirects)
        </h2>
        <p className="text-sm text-gray-500">
          Thiết lập chuyển hướng link cũ sang link mới để giữ thứ hạng SEO.
        </p>
      </div>
      <RedirectManager redirects={redirects} />
    </div>
  );
}
