import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import SidebarLayout from "@/components/SidebarLayout";

export default async function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session || session.role !== "user") {
    redirect("/login");
  }

  return <SidebarLayout session={session}>{children}</SidebarLayout>;
}
