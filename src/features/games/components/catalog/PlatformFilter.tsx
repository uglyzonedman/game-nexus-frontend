import { FilterGroup } from '@/features/games/components/catalog/FilterGroup';
import { usePlatforms } from '@/features/games/hooks/usePlatforms';

interface PlatformFilterProps {
  selected: number[];
  onToggle: (id: number) => void;
  onReset: () => void;
}

export const PlatformFilter = ({ selected, onToggle, onReset }: PlatformFilterProps) => {
  const { data: platforms, isLoading } = usePlatforms();

  return (
    <FilterGroup title="Платформы" canReset={selected.length > 0} onReset={onReset}>
      <div className="thin-scrollbar grid max-h-56 grid-cols-2 gap-2 overflow-y-auto pr-1.5">
        {isLoading
          ? Array.from({ length: 6 }).map((_, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: статичный скелетон
              <div key={index} className="h-10 animate-pulse rounded-[10px] bg-surface" />
            ))
          : platforms?.map((platform) => {
              const active = selected.includes(platform.id);

              return (
                <button
                  key={platform.id}
                  type="button"
                  aria-pressed={active}
                  title={platform.name}
                  onClick={() => onToggle(platform.id)}
                  className={`flex h-10 cursor-pointer items-center justify-center rounded-[10px] px-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-surface text-foreground hover:bg-surface-hover'
                  }`}
                >
                  <span className="truncate">{platform.name}</span>
                </button>
              );
            })}
      </div>
    </FilterGroup>
  );
};
