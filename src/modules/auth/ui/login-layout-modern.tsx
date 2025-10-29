// src/components/layout/LoginLayoutModern.tsx
import Image from "next/image";
import { ReactNode } from "react";

interface LoginLayoutProps {
  children: ReactNode;
}

export default function LoginLayoutModern({ children }: LoginLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-[#fdfdfd] to-[#f3f7f2]">
      {/* Header institucional */}
      <header
        className="absolute top-0 left-0 flex w-full items-center justify-start bg-[#00549F] px-6 py-2"
        role="banner"
      >
        <a
          href="https://www.gov.co/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ir al sitio web oficial del Gobierno de Colombia"
          className="flex items-center"
        >
          <Image
            src="/logos/govco.svg"
            alt="Logo GOV.CO del Gobierno de Colombia"
            width={80}
            height={17}
            priority
          />
        </a>
      </header>

      {/* Logo FAG centrado */}
      <div className="mt-10 mb-4 flex justify-center">
        <Image
          src="/logos/logo-fag.svg"
          alt="Logo Fondo Agropecuario de Garantías (FAG)"
          width={200}
          height={94}
          priority
        />
      </div>

      {/* Contenedor principal del formulario */}
      <main
        className="w-[400px] max-w-[90%] rounded-2xl border border-gray-100 bg-white p-8 shadow-lg"
        role="main"
      >
        {children}
      </main>
    </div>
  );
}
