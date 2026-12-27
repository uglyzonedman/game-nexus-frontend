import type { ReactNode } from 'react';

interface FilterGroupProps {
  title: string;
  canReset: boolean;
  onReset: () => void;
  children: ReactNode;
}

export const FilterGroup = ({ title, canReset, onReset, children }: FilterGroupProps) => {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-medium text-muted-foreground">{title}</span>
        {canReset && (
          <button
            type="button"
            onClick={onReset}
            className="cursor-pointer text-xs font-medium text-primary hover:underline"
          >
            Сбросить
          </button>
        )}
      </div>

      {children}
    </div>
  );
};
