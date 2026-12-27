import { LayoutGrid, Menu } from 'lucide-react';
import type { ViewMode } from '@/features/games/model/catalog';

const viewModes = [
  { value: 'grid', label: 'Сетка', Icon: LayoutGrid },
  { value: 'list', label: 'Список', Icon: Menu },
] as const;

interface ViewToggleProps {
  value: ViewMode;
  onChange: (value: ViewMode) => void;
}

export function ViewToggle({ value, onChange }: ViewToggleProps) {
  return (
    <div
      role="group"
      aria-label="Вид каталога"
      className="ml-auto flex items-center gap-1 rounded-[12px] bg-surface p-1"
    >
      {viewModes.map(({ value: mode, label, Icon }) => (
        <button
          key={mode}
          type="button"
          aria-label={label}
          aria-pressed={value === mode}
          onClick={() => onChange(mode)}
          className={`flex size-10 cursor-pointer items-center justify-center rounded-[10px] transition-colors ${
            value === mode
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:bg-surface-hover hover:text-foreground'
          }`}
        >
          <Icon className="size-4" aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
