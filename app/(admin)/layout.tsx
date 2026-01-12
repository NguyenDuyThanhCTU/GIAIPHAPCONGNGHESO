import { Inter } from "next/font/google";
import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { AdminLayoutWrapper } from "@/components/admin/layout/admin-layout-wrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Admin Dashboard",
  robots: "noindex, nofollow",
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSession();

  if (!user) {
    redirect("/login");
  }

  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Wrapper này xử lý logic UI, không cần Context Provider */}
        <AdminLayoutWrapper user={user}>{children}</AdminLayoutWrapper>
      </body>
    </html>
  );
}
