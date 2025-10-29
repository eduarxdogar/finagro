// src/components/ui/recaptcha.tsx
"use client";

import ReCAPTCHA from "react-google-recaptcha";

interface ReCaptchaProps {
  onChange: (token: string | null) => void;
  onExpired?: () => void;
  onError?: () => void;
  theme?: "light" | "dark";
  size?: "normal" | "compact";
}

export default function ReCaptchaWrapper({
  onChange,
  onExpired,
  onError,
  theme = "light",
  size = "normal",
}: Readonly<ReCaptchaProps>) {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  if (!siteKey) {
    console.error("❌ NEXT_PUBLIC_RECAPTCHA_SITE_KEY no está definida");

    return null;
  }

  return (
    <ReCAPTCHA
      sitekey={siteKey}
      onChange={onChange}
      onExpired={onExpired}
      onErrored={onError}
      theme={theme}
      size={size}
    />
  );
}
