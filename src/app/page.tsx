// src/app/page.tsx
"use client";

import LoginForm from "@/components/forms/login-form";
import LoginLayout from "@/components/layout/login-layout-modern";

export default function Page() {
  return (
    <LoginLayout>
      <LoginForm />
    </LoginLayout>
  );
}
