import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { AdminSidebar } from "@/components/admin/sidebar";
import { AdminTopbar } from "@/components/admin/topbar";

export default async function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-surface">
      <AdminSidebar />
      <div className="lg:pe-64">
        <AdminTopbar user={user} />
        <main className="p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
}
