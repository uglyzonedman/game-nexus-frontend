import type { InputHTMLAttributes, ReactNode } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

// Клик по иконке проходит сквозь неё в поле, но кнопки внутри слота остаются кликабельными
const iconSlotClassName =
  'pointer-events-none absolute inset-y-0 flex items-center text-muted-foreground [&_a]:pointer-events-auto [&_button]:pointer-events-auto [&_svg]:size-4 [&_svg]:shrink-0';

export const Input = ({ label, id, leftIcon, rightIcon, className = '', ...props }: InputProps) => {
  return (
    <div>
      {label && (
        <label htmlFor={id} className="mb-2 block text-sm font-semibold text-foreground">
          {label}
        </label>
      )}
      <div className="relative">
        {leftIcon && <span className={`${iconSlotClassName} left-4`}>{leftIcon}</span>}
        <input
          id={id}
          className={`h-12 w-full rounded-[12px] border border-transparent bg-surface px-4 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary ${
            leftIcon ? 'pl-11' : ''
          } ${rightIcon ? 'pr-11' : ''} ${className}`}
          {...props}
        />
        {rightIcon && <span className={`${iconSlotClassName} right-4`}>{rightIcon}</span>}
      </div>
    </div>
  );
};
