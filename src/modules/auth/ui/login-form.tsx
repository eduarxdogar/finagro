"use client";

import Button from "@/shared/components/button";
import Input from "@/shared/components/input";
import Snackbar from "./snackbar";
import ReCaptchaWrapper from "./recatpcha";
import { useLoginForm } from "../hooks/useLoginForm";

export default function LoginForm() {
  const { formData, errors, isLoading, handleChange, handleSubmit } = useLoginForm();

  return (
    <form className="mx-auto flex w-full max-w-sm flex-col gap-4" onSubmit={handleSubmit}>
      <div>
        <Input
          type="text"
          placeholder="nombre@finagromail.com"
          required
          label="Correo"
          value={formData.email}
          onChange={(e) => handleChange("email", e.target.value)}
          disabled={isLoading}
          error={errors.email}
        />
      </div>

      <div>
        <Input
          type="password"
          placeholder="******"
          required
          label="Contraseña"
          value={formData.password}
          onChange={(e) => handleChange("password", e.target.value)}
          disabled={isLoading}
          error={errors.password}
        />
      </div>

      <div className="text-center">
        <label
          htmlFor="security-checkbox"
          className="block text-center text-[11px] leading-[16px] font-medium tracking-[0.5px] text-[#1C1C1C]"
          style={{ fontFamily: "Roboto, sans-serif" }}
        >
          Verificación de seguridad
        </label>
        <div className="mt-2 flex justify-center">
          <ReCaptchaWrapper
            onChange={(token) => handleChange("recaptchaToken", token || "")}
            onExpired={() => () => handleChange("recaptchaToken", "")}
          />
        </div>
        {errors.recaptchaToken && (
          <p className="mt-1 text-xs text-red-600">{errors.recaptchaToken}</p>
        )}
      </div>

      <Button type="submit" disabled={isLoading}>
        Iniciar sesión
      </Button>

      <Snackbar message="Campos obligatorios (*)" />
    </form>
  );
}
