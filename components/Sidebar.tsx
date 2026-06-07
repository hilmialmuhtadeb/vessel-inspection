"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Ship, ClipboardCheck, AlertTriangle, Settings, LogOut } from "lucide-react";

const menuItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Master Kapal", href: "/vessels", icon: Ship },
  { name: "Log Inspeksi", href: "/inspections", icon: ClipboardCheck },
  { name: "Temuan / Defects", href: "/findings", icon: AlertTriangle },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-full bg-slate-900 text-white flex flex-col justify-between border-r border-slate-800">
      {/* Bagian Atas: Logo */}
      <div>
        <div className="h-16 flex items-center px-6 border-b border-slate-800 gap-2">
          <Ship className="text-blue-400" size={24} />
          <span className="font-bold text-lg tracking-wider text-slate-100">vessel-inspect</span>
        </div>

        {/* Menu Navigasi */}
        <nav className="p-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
                }`}
              >
                <Icon size={18} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bagian Bawah: Settings & Logout */}
      <div className="p-4 border-t border-slate-800 space-y-1">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-slate-100 transition-colors"
        >
          <Settings size={18} />
          Settings
        </Link>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-rose-400 hover:bg-rose-950/30 hover:text-rose-300 transition-colors text-left">
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}