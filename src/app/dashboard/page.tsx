"use client";

import React from "react";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#f8fafc] p-8">
      {/* Contenedor central */}
      <section className="mx-auto w-full max-w-[1300px] rounded-2xl border border-gray-200 bg-white shadow-sm">
        
        {/* Header (breadcrumb y título) */}
        <header className="border-b border-gray-100 px-8 py-6">
          <nav className="text-sm text-gray-500 mb-2">
            valueCrumb &nbsp;&gt;&nbsp;
            <span className="text-primary font-medium">valueCrumb</span>
          </nav>
          <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
        </header>

        {/* Zona de contenido del dashboard */}
        <div className="p-8">
          <div className="flex items-center justify-center min-h-[400px] rounded-xl border border-gray-100 bg-gray-50 text-gray-400 text-sm">
            <p>
              Aquí irá el contenido principal del Dashboard (gráficos, tablas, etc.)
            </p>
          </div>
        </div>

      </section>
    </main>
  );
}
