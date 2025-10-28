"use client";

import { useRef, forwardRef, useImperativeHandle } from "react";
import { ReCAPTCHA } from "react-google-recaptcha";

interface ReCaptchaProps {
  onChange: (token: string | null) => void;
  onExpired?: () => void;
  onError?: () => void;
  theme?: "light" | "dark";
  size?: "normal" | "compact";
}

export interface ReCaptchaRef {
  reset: () => void;
  execute: () => void;
  getValue: () => string | null;
}

const ReCaptcha = forwardRef<ReCaptchaRef, ReCaptchaProps>(
  ({ onChange, onExpired, onError, theme = "light", size = "normal" }, ref) => {
    return (
      <ReCAPTCHA
        sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!}
        onChange={onChange}
        onExpired={onExpired}
        onErrored={onError}
        theme={theme}
        size={size}
        ref={ref as React.Ref<ReCAPTCHA>}
      />
    );
  },
);

ReCaptcha.displayName = "ReCaptcha";

export default ReCaptcha;
