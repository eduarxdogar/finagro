import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "El correo electrónico es obligatorio")
    .email("Debe ser un correo electrónico válido")
    .toLowerCase()
    .trim(),
  password: z
    .string()
    .min(1, "La contraseña es obligatoria")
    .min(8, "La contraseña debe tener al menos 8 caracteres")
    .max(100, "La contraseña no puede exceder 100 caracteres"),
  recaptchaToken: z.string().min(1, "Debe completar la verificación de seguridad"),
});

// Tipo TypeScript inferido del schema
export type LoginFormData = z.infer<typeof loginSchema>;
