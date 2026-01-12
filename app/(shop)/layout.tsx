import { getMenuBySlug, getSystemSettings } from "@/actions/storefront";
import { Header } from "@/components/storefront/header";
import { Footer } from "@/components/storefront/footer";
import { AnalyticsTracker } from "@components/admin/analytics/analytics-tracker";

export default async function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Fetch dữ liệu song song
  const [settings, headerMenu, footerMenu] = await Promise.all([
    getSystemSettings(),
    getMenuBySlug("header-main"), // Slug này bạn phải tạo trong Admin > Menu
    getMenuBySlug("footer-main"), // Slug này cũng vậy
  ]);
  return (
    <div className="flex flex-col min-h-screen">
      <AnalyticsTracker /> {/* Đo traffic */}
      <Header settings={settings} menuItems={headerMenu} />
      <main className="flex-grow pt-[72px]">
        {/* pt-[72px] để bù cho Header fixed */}
        {children}
      </main>
      <Footer settings={settings} menuItems={footerMenu} />
    </div>
  );
}
