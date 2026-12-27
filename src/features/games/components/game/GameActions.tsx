'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export const GameActions = () => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-[12px] bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        <span>Добавить в библиотеку</span>
        <ChevronDown className="size-4" aria-hidden="true" />
      </button>

      <button
        type="button"
        className="inline-flex h-11 cursor-pointer items-center rounded-[12px] bg-surface px-4 text-sm font-semibold text-foreground transition-colors hover:bg-surface-hover"
      >
        В тир-лист
      </button>

      <button
        type="button"
        aria-pressed={isFavorite}
        onClick={() => setIsFavorite((prev) => !prev)}
        className={`inline-flex h-11 cursor-pointer items-center rounded-[12px] px-4 text-sm font-semibold transition-colors ${
          isFavorite
            ? 'bg-primary-soft text-primary'
            : 'bg-surface text-foreground hover:bg-surface-hover'
        }`}
      >
        {isFavorite ? 'В избранном' : 'В избранное'}
      </button>
    </div>
  );
};
