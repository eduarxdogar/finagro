// src/components/ui/Button.tsx
import { ButtonHTMLAttributes } from "react";
import { clsx } from "clsx";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({ className, children, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={clsx(
        "w-full rounded-md bg-[#78972B] py-2.5 font-semibold text-white transition-colors hover:bg-[#6C8825]",
        className,
      )}
    >
      {children}
    </button>
  );
}
