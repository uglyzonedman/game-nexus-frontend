import { Check } from 'lucide-react';
import { FilterGroup } from '@/features/games/components/catalog/FilterGroup';
import { useGenres } from '@/features/games/hooks/useGenres';

interface GenreFilterProps {
  selected: number[];
  onToggle: (id: number) => void;
  onReset: () => void;
}

export const GenreFilter = ({ selected, onToggle, onReset }: GenreFilterProps) => {
  const { data: genres, isLoading } = useGenres();

  return (
    <FilterGroup title="Жанры" canReset={selected.length > 0} onReset={onReset}>
      <div className="thin-scrollbar max-h-80 space-y-1 overflow-y-auto pr-1.5">
        {isLoading
          ? Array.from({ length: 8 }).map((_, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: статичный скелетон
              <div key={index} className="flex items-center gap-3 py-1.5">
                <span className="size-5 shrink-0 animate-pulse rounded-[6px] bg-surface" />
                <span className="h-4 w-28 animate-pulse rounded bg-surface" />
              </div>
            ))
          : genres?.map((genre) => {
              const checked = selected.includes(genre.id);

              return (
                <label
                  key={genre.id}
                  className="group flex cursor-pointer items-center gap-3 rounded-[8px] py-1.5 pr-2 transition-colors hover:bg-surface/60"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggle(genre.id)}
                    className="peer sr-only"
                  />
                  <span
                    className={`flex size-5 shrink-0 items-center justify-center rounded-[6px] border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-primary/40 ${
                      checked
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-surface group-hover:border-primary/60'
                    }`}
                  >
                    {checked && <Check className="size-3.5 stroke-[3]" aria-hidden="true" />}
                  </span>
                  <span className="truncate text-sm text-foreground">{genre.name}</span>
                </label>
              );
            })}
      </div>
    </FilterGroup>
  );
};
