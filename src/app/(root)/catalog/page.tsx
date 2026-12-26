"use client";
import { Input } from "@/shared/ui/Input";
import { Select } from "@/shared/ui/Select";
import { Search, X } from "lucide-react";
import { useState } from "react";

const sortOptions = [
  { value: "popular", label: "По популярности" },
  { value: "price", label: "Сначала дешёвые" },
  { value: "rating", label: "По рейтингу" },
] as const;

type Sort = (typeof sortOptions)[number]["value"];

const GamesPage = () => {
  const [sort, setSort] = useState<Sort>("popular");
  return (
    <div>
      <h3>Каталог игр</h3>
      <p>24 игры · цены в Steam, Epic Games Store и GOG</p>

      <div className="flex items-center">
        <Input
          placeholder="Название, студия, тег"
          leftIcon={
            <button
              type="button"
              aria-label="Очистить"
              // onClick={() => setQuery("")}
              className="cursor-pointer"
            >
              <Search />
            </button>
          }
        />

        <Select
          aria-label="Сортировка"
          options={sortOptions}
          value={sort}
          onChange={setSort}
          className="w-56"
        />

        <div className="flex items-center"></div>
      </div>
    </div>
  );
};

export default GamesPage;
