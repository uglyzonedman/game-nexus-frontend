"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  /** Текущая страница (0-indexed) */
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  className?: string;
}

type PageItem = number | "ellipsis-start" | "ellipsis-end";

function getPageItems(current: number, total: number): PageItem[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index);
  }

  const items: PageItem[] = [0];
  const start = Math.max(1, current - 1);
  const end = Math.min(total - 2, current + 1);

  if (start > 1) items.push("ellipsis-start");

  for (let index = start; index <= end; index++) {
    items.push(index);
  }

  if (end < total - 2) items.push("ellipsis-end");

  items.push(total - 1);
  return items;
}

const navButtonClass =
  "flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-[10px] text-foreground transition-colors hover:bg-surface-hover disabled:pointer-events-none disabled:opacity-40";

export function Pagination({
  page,
  totalPages,
  onChange,
  className = "",
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const items = getPageItems(page, totalPages);

  return (
    <nav
      aria-label="Пагинация"
      className={`flex items-center justify-center ${className}`}
    >
      <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-[12px] border border-border bg-surface p-1">
        <button
          type="button"
          aria-label="Предыдущая страница"
          disabled={page <= 0}
          onClick={() => onChange(page - 1)}
          className={navButtonClass}
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>

        {items.map((item) => {
          if (typeof item !== "number") {
            return (
              <span
                key={item}
                aria-hidden="true"
                className="flex size-10 select-none items-center justify-center text-sm text-muted-foreground"
              >
                …
              </span>
            );
          }

          const isActive = item === page;

          return (
            <button
              key={item}
              type="button"
              aria-label={`Страница ${item + 1}`}
              aria-current={isActive ? "page" : undefined}
              onClick={() => onChange(item)}
              className={`flex h-10 min-w-10 cursor-pointer items-center justify-center rounded-[10px] px-2.5 text-sm font-semibold tabular-nums transition-colors ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-surface-hover"
              }`}
            >
              {item + 1}
            </button>
          );
        })}

        <button
          type="button"
          aria-label="Следующая страница"
          disabled={page >= totalPages - 1}
          onClick={() => onChange(page + 1)}
          className={navButtonClass}
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
