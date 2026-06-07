import React from "react";
import Sidebar from "@/components/Sidebar";
import { Bell, User } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen w-full overflow-hidden">
      {/* Sidebar - Fixed di kiri */}
      <Sidebar />

      {/* Konten Utama (Header + Main Content) */}
      <div className="flex flex-col flex-1 h-full overflow-hidden">
        {/* Header / Navbar Atas */}
        <header className="flex items-center justify-between h-16 px-6 bg-white border-b border-slate-200 min-h-16">
          <div className="text-sm font-medium text-slate-500">
            Internal Infrastructure / <span className="text-slate-900 font-semibold">Vessel Inspection</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-full transition">
              <Bell size={20} />
            </button>
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold text-sm">
                HC
              </div>
              <span className="text-sm font-medium hidden md:inline">Inspector Admin</span>
            </div>
          </div>
        </header>

        {/* Area Konten Dinamis yang bisa di-scroll */}
        <main className="flex-1 p-6 overflow-y-auto bg-slate-50">
          {children}
        </main>
      </div>
    </div>
  );
}