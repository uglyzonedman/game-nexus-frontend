const tabs = [
  { value: 'overview', label: 'Обзор' },
  { value: 'news', label: 'Новости' },
  { value: 'reviews', label: 'Отзывы' },
] as const;

export type GameTab = (typeof tabs)[number]['value'];

interface GameTabsProps {
  value: GameTab;
  onChange: (tab: GameTab) => void;
}

export const GameTabs = ({ value, onChange }: GameTabsProps) => {
  return (
    <div
      role="tablist"
      aria-label="Разделы игры"
      className="mt-8 flex items-center gap-7 border-b border-border"
    >
      {tabs.map(({ value: tab, label }) => {
        const isActive = value === tab;

        return (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab)}
            className={`relative cursor-pointer pb-3 text-sm font-semibold transition-colors ${
              isActive
                ? 'text-foreground after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:rounded-full after:bg-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
};
