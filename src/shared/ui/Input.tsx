import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, id, className = "", ...props }: InputProps) {
  return (
    <div>
      {label && (
        <label
          htmlFor={id}
          className="mb-2 block text-sm font-semibold text-foreground"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        className={`h-12 w-full rounded-[12px] border border-transparent bg-surface px-4 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary ${className}`}
        {...props}
      />
    </div>
  );
}
