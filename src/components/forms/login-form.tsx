"use client";

import Button from "@/components/ui/button";
import Snackbar from "../ui/snackbar";
import Input from "../ui/input";
import ReCaptcha, { ReCaptchaRef } from "../ui/recatpcha";
import { useRef, useState } from "react";
import { ReCAPTCHA } from "react-google-recaptcha";

export default function LoginForm() {
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!recaptchaToken) {
      console.error("Por favor completa el reCAPTCHA");

      return;
    }

    // Tu lógica de login...

    // Reset después del submit (si falla)
    recaptchaRef.current?.reset();
    setRecaptchaToken(null);
  };

  return (
    <form className="mx-auto flex w-full max-w-sm flex-col gap-4" onSubmit={handleSubmit}>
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
        <ReCAPTCHA sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!} ref={recaptchaRef} />
        <ReCaptcha
          ref={recaptchaRef}
          onChange={setRecaptchaToken}
          onExpired={() => setRecaptchaToken(null)}
          size="normal"
        />
      </div>

      <Button type="submit">Iniciar sesión</Button>

      <Snackbar message="Campos obligatorios (*)" />
    </form>
  );
}
