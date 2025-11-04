"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  BarChart2,
  FileText,
  Settings,
  LogOut,
  Users,
  Layers,
} from "lucide-react";

const navItems = [
  { name: "Inicio", href: "/dashboard", icon: <Home size={18} /> },
  { name: "Usuarios", href: "/dashboard/users", icon: <Users size={18} /> },
  { name: "Reportes", href: "/dashboard/reports", icon: <FileText size={18} /> },
  { name: "Analítica", href: "/dashboard/analytics", icon: <BarChart2 size={18} /> },
  { name: "Módulos", href: "/dashboard/modules", icon: <Layers size={18} /> },
  { name: "Configuración", href: "/dashboard/settings", icon: <Settings size={18} /> },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 min-h-screen bg-white shadow-sm border-r flex flex-col">
      {/* LOGO */}
      <div className="flex items-center gap-2 px-6 h-16 border-b">
        <div className="w-8 h-8 bg-blue-600 rounded-lg" />
        <span className="font-semibold text-lg text-gray-800">MiPanel</span>
      </div>

      {/* MENÚ DE NAVEGACIÓN */}
      <nav className="flex-1 px-4 py-6 overflow-y-auto">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                    isActive
                      ? "bg-blue-50 text-blue-600 font-medium"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* USUARIO / CIERRE DE SESIÓN */}
      <div className="border-t px-6 py-4">
        <button
          type="button"
          className="flex items-center gap-3 w-full text-gray-700 hover:text-red-600 transition-colors"
        >
          <LogOut size={18} />
          <span>Cerrar sesión</span>
        </button>
      </div>
    </aside>
  );
}
