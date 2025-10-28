// src/components/ui/Snackbar.tsx
interface SnackbarProps {
  message: string;
  visible?: boolean;
}

export default function Snackbar({ message, visible }: SnackbarProps) {
  if (!visible) return null;

  return (
    <div
      className="animate-fadeIn mt-3 rounded-md bg-[#00549F] p-3 text-center text-sm text-white"
      role="alert"
    >
      {message}
    </div>
  );
}
