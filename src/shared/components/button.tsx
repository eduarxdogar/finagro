// src/components/ui/Button.tsx
import { ButtonHTMLAttributes } from "react";
import { cn } from "../lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({ className, children, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={cn(
        "w-full rounded-md bg-[#78972b] py-2.5 font-semibold text-white transition-colors hover:bg-[#6C8825]",
        className,
      )}
    >
      {children}
    </button>
  );
}
