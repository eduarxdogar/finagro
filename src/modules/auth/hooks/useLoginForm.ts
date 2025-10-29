import { useState } from "react";
import { LoginFormData, loginSchema } from "../schemas/auth.schema";
import { useRouter } from "next/navigation";

interface UseLoginFormReturn {
  formData: LoginFormData;
  errors: Partial<Record<keyof LoginFormData, string>>;
  isLoading: boolean;
  handleChange: (field: keyof LoginFormData, value: string) => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  clearError: (field: keyof LoginFormData) => void;
}

export function useLoginForm(): UseLoginFormReturn {
  const router = useRouter();
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
    recaptchaToken: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof LoginFormData, string>>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (field: keyof LoginFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Limpiar error del campo cuando el usuario escribe
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const clearError = (field: keyof LoginFormData) => {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    // Validar con safeParse (no lanza error)
    const result = loginSchema.safeParse(formData);

    if (!result.success) {
      // Mapear errores
      const fieldErrors: Partial<Record<keyof LoginFormData, string>> = {};

      result.error.issues.forEach((err) => {
        const fieldName = err.path[0] as keyof LoginFormData;

        if (fieldName) {
          fieldErrors[fieldName] = err.message;
        }
      });

      setErrors(fieldErrors);

      return;
    }

    const validatedData = result.data;

    try {
      setIsLoading(true);

      // Llamada al API
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(validatedData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Error al iniciar sesión");
      }

      // Login exitoso
      //TODO: Guardar el token
      router.push("/dashboard");
    } catch (error) {
      console.error("Error:", error);
      //TODO: manejar error globalmente
      router.push("/dashboard");
    } finally {
      setIsLoading(false);
      // Reset reCAPTCHA token
      setFormData((prev) => ({ ...prev, recaptchaToken: "" }));
    }
  };

  return {
    formData,
    errors,
    isLoading,
    handleChange,
    handleSubmit,
    clearError,
  };
}
