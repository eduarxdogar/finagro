"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Home,
  Database,
  RotateCcw,
  FileText,
  BarChart2,
  ChevronLeft,
  LogOut,
} from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: <Home size={18} /> },
  { name: "Administración", href: "/dashboard/admin", icon: <Database size={18} /> },
  { name: "Recuperación de garantías", href: "/dashboard/garantias", icon: <RotateCcw size={18} /> },
  { name: "Procesos contables", href: "/dashboard/contabilidad", icon: <FileText size={18} /> },
  { name: "Reportes", href: "/dashboard/reportes", icon: <BarChart2 size={18} /> },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`relative flex flex-col bg-white border-r shadow-sm transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      } min-h-screen`}
    >
      {/* LOGO */}
      <div className="flex items-center justify-between px-4 h-16 border-b">
        <div className="flex items-center gap-2">
          <Image
            src="/logos/logo-fag.svg"
            alt="Logo FAG"
            width={collapsed ? 60 : 90}
            height={collapsed ? 60 : 90}
            className="object-contain"
          />
        </div>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-gray-500 hover:text-gray-700"
        >
          <ChevronLeft
            size={20}
            className={`transition-transform duration-300 ${
              collapsed ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* MENÚ DE NAVEGACIÓN */}
      <nav className="flex-1 px-3 py-6 overflow-y-auto">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                    isActive
                      ? "bg-gray-100 text-gray-900 font-medium"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {item.icon}
                  {!collapsed && (
                    <div className="flex flex-col leading-tight">
                      <span>{item.name}</span>
                      <span className="text-xs text-gray-400">
                        {item.name === "Administración" &&
                          "Administración de garant..."}
                        {item.name === "Recuperación de garantías" &&
                          "Recuperación de garant..."}
                      </span>
                    </div>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* BOTÓN DE CIERRE DE SESIÓN */}
      <div className="border-t px-4 py-4">
        <button
          type="button"
          className="flex items-center gap-3 w-full text-gray-700 hover:text-red-600 transition-colors"
        >
          <LogOut size={18} />
          {!collapsed && <span>Cerrar sesión</span>}
        </button>
      </div>
    </aside>
  );
}
