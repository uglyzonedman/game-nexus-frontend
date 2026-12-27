import { Search, X } from 'lucide-react';
import { ViewToggle } from '@/features/games/components/catalog/ViewToggle';
import { type Sort, sortOptions, type ViewMode } from '@/features/games/model/catalog';
import { Input } from '@/shared/ui/Input';
import { Select } from '@/shared/ui/Select';

interface CatalogToolbarProps {
  query: string;
  onQueryChange: (query: string) => void;
  sort: Sort;
  onSortChange: (sort: Sort) => void;
  view: ViewMode;
  onViewChange: (view: ViewMode) => void;
}

export const CatalogToolbar = ({
  query,
  onQueryChange,
  sort,
  onSortChange,
  view,
  onViewChange,
}: CatalogToolbarProps) => {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      <div className="w-full sm:w-72">
        <Input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Название, студия, тег"
          leftIcon={<Search aria-hidden="true" />}
          rightIcon={
            query ? (
              <button
                type="button"
                aria-label="Очистить"
                onClick={() => onQueryChange('')}
                className="cursor-pointer transition-colors hover:text-foreground"
              >
                <X aria-hidden="true" />
              </button>
            ) : undefined
          }
        />
      </div>

      <Select
        aria-label="Сортировка"
        options={sortOptions}
        value={sort}
        onChange={onSortChange}
        className="w-56 [&>div>button]:font-semibold"
      />

      <ViewToggle value={view} onChange={onViewChange} />
    </div>
  );
};
