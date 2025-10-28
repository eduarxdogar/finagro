// src/components/ui/Input.tsx
import { InputHTMLAttributes } from "react";
import clsx from "clsx";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export default function Input({ label, className, ...props }: InputProps) {
  return (
    <label className="flex flex-col">
      <div
        className="flex items-center gap-1 text-base leading-6 font-medium tracking-[0.15px] text-[#1C1C1C]"
        style={{ fontFamily: "Roboto, sans-serif" }}
      >
        <span>{label}</span>
        {props.required && <span className="text-red-500">*</span>}
      </div>

      <input
        {...props}
        className={clsx(
          "mt-1 rounded-md border border-gray-300 p-2 text-[#1C1C1C] transition-all focus:ring-2 focus:ring-[#00549F] focus:outline-none",
          className,
        )}
      />
    </label>
  );
}
