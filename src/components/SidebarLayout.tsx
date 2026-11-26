"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/actions/auth";
import { SessionPayload } from "@/lib/auth";
import {
  Home,
  LayoutGrid,
  Users,
  PlusCircle,
  FileText,
  HelpCircle,
  LogOut,
  User as UserIcon,
} from "lucide-react";

export default function SidebarLayout({
  session,
  children,
}: {
  session: SessionPayload;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = session.role === "admin";

  const navItems = isAdmin
    ? [
        { label: "Home", href: "/admin/home", icon: Home },
        { label: "Admin Dashboard", href: "/admin/dashboard", icon: LayoutGrid },
        { label: "Kelola Anggota", href: "/admin/anggota", icon: Users },
      ]
    : [
        { label: "Home", href: "/user/home", icon: Home },
        { label: "Aduan Baru", href: "/user/aduan/create", icon: PlusCircle },
        { label: "Aduan Anda", href: "/user/aduan/list", icon: FileText },
        { label: "FAQ", href: "/user/faq", icon: HelpCircle },
      ];

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-[260px] md:fixed md:h-screen bg-white border-b md:border-b-0 md:border-r border-slate-200 p-5 flex flex-col justify-between z-30">
        <div>
          <div className="mb-8 px-3">
            <h4 className="text-xl font-bold text-blue-600 tracking-tight">
              FP <span className="text-slate-900">Fasiliticare</span>
            </h4>
            <small className="text-xs font-semibold text-slate-400 tracking-wider">
              KOST VILLA TEMBALANG C3
            </small>
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${
                    isActive
                      ? "bg-indigo-50 text-blue-600 font-bold"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-800 font-medium"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Info & Logout */}
        <div className="mt-8 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
              <UserIcon className="w-4 h-4" />
            </div>
            <div className="overflow-hidden">
              <div className="font-bold text-sm text-slate-800 truncate">
                {session.username}
              </div>
              <div className="text-xs text-slate-400 truncate">
                {isAdmin
                  ? "Administrator"
                  : `Kamar ${session.nomor_kamar ?? "Penghuni"}`}
              </div>
            </div>
          </div>

          <form action={logoutAction}>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-sm font-semibold transition"
            >
              <LogOut className="w-4 h-4" />
              Keluar
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-[260px] p-5 md:p-8">{children}</main>
    </div>
  );
}
