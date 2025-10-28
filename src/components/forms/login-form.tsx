"use client";

import Input from "@/components/ui/input";
import Button from "@/components/ui/button";
import Snackbar from "@/components/ui/snackbar";

export default function LoginForm() {
  return (
    <form className="mx-auto flex w-full max-w-sm flex-col gap-4">
      <div>
        <Input type="email" placeholder="nombre@finagromail.com" required label="Correo" />
      </div>

      <div>
        <Input type="password" placeholder="******" required label="Contraseña" />
      </div>

      <div className="text-center">
        <label
          htmlFor="security-checkbox"
          className="block text-center text-[11px] leading-[16px] font-medium tracking-[0.5px] text-[#1C1C1C]"
          style={{ fontFamily: "Roboto, sans-serif" }}
        >
          Verificación de seguridad
        </label>
        <div className="mt-1 flex items-center justify-center gap-2 rounded-md border border-gray-300 p-2">
          <input id="security-checkbox" type="checkbox" disabled />
          <span className="text-sm text-gray-600">I&apos;m not a robot</span>
        </div>
      </div>

      <Button type="submit">Iniciar sesión</Button>

      <Snackbar message="Campos obligatorios (*)" />
    </form>
  );
}
