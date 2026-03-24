import AdminSidebar from "@/components/AdminSidebar";
import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin-token")?.value;
  const decoded: any = verifyToken(token || "");

  return (
    <div className="admin-layout">
      <AdminSidebar role={decoded?.role || "admin"} />
      <main className="admin-content">{children}</main>
    </div>
  );
}
