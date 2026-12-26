"use client";

import { TrandGameCard } from "@/features/trands/components/TrandGameCard";
import { useGames } from "@/shared/hooks/useGames";
import { Input } from "@/shared/ui/Input";
import { Select } from "@/shared/ui/Select";
import { LayoutGrid, Menu, Search, X } from "lucide-react";
import { useState } from "react";

const sortOptions = [
  { value: "popular", label: "По популярности" },
  { value: "price", label: "Сначала дешёвые" },
  { value: "rating", label: "По рейтингу" },
] as const;

type Sort = (typeof sortOptions)[number]["value"];
type ViewMode = "grid" | "list";

const GamesPage = () => {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("popular");
  const [view, setView] = useState<ViewMode>("grid");

  const [page, setPage] = useState(0);

  const { data: games } = useGames({ page: page, size: 20 });

  return (
    <section className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Каталог игр
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">24 игры</span> · цены в
        Steam, Epic Games Store и GOG
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="w-full sm:w-72">
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Название, студия, тег"
            leftIcon={<Search aria-hidden="true" />}
            rightIcon={
              query ? (
                <button
                  type="button"
                  aria-label="Очистить"
                  onClick={() => setQuery("")}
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
          onChange={setSort}
          className="w-56 [&>div>button]:font-semibold"
        />

        <div
          role="group"
          aria-label="Вид каталога"
          className="ml-auto flex items-center gap-1 rounded-[12px] bg-surface p-1"
        >
          <button
            type="button"
            aria-label="Сетка"
            aria-pressed={view === "grid"}
            onClick={() => setView("grid")}
            className={`flex size-10 cursor-pointer items-center justify-center rounded-[10px] transition-colors ${
              view === "grid"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-surface-hover hover:text-foreground"
            }`}
          >
            <LayoutGrid className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Список"
            aria-pressed={view === "list"}
            onClick={() => setView("list")}
            className={`flex size-10 cursor-pointer items-center justify-center rounded-[10px] transition-colors ${
              view === "list"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-surface-hover hover:text-foreground"
            }`}
          >
            <Menu className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-6 flex gap-6">
        <aside className="hidden w-60 shrink-0 lg:block">Filters</aside>

        <div className="grid min-w-0 flex-1 grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
          {games?.content.map((game) => (
            <TrandGameCard key={game.id} game={game} />
          ))}

          {/* <div>{games?.page.}</div> */}
        </div>
      </div>
    </section>
  );
};

export default GamesPage;
