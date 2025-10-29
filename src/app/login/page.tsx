// src/app/page.tsx
"use client";

import LoginForm from "@/modules/auth/ui/login-form";
import LoginLayout from "@/modules/auth/ui/login-layout-modern";

export default function Page() {
  return (
    <LoginLayout>
      <LoginForm />
    </LoginLayout>
  );
}
