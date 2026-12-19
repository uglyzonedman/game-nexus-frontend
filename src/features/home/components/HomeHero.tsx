"use client";

import { Heart, Star } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { GameCover } from "@/shared/ui/GameCover";

const intro = [
  {
    id: 1,
    name: "Clair Obscur: Expedition 33",
    genre: "RPG",
    description:
      "Пошаговая RPG с реакциями в реальном времени в мире, вдохновлённом Belle Époque",
    ball: 9.4,
    metacritic: 91,
    online: 412000,
    price: 2999,
    priceWithSale: 2249,
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1903340/library_hero.jpg",
    thumbnail:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1903340/capsule_616x353.jpg",
  },
  {
    id: 2,
    name: "ELDEN RING",
    genre: "Action RPG",
    description:
      "Мрачная фэнтезийная action-RPG с открытым миром от FromSoftware и Джорджа Мартина",
    ball: 9.6,
    metacritic: 96,
    online: 185000,
    price: 3599,
    priceWithSale: 2519,
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/library_hero.jpg",
    thumbnail:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/capsule_616x353.jpg",
  },
  {
    id: 3,
    name: "Baldur's Gate 3",
    genre: "RPG",
    description:
      "Масштабная партийная RPG по правилам D&D с глубокой нелинейностью и кооперативом",
    ball: 9.7,
    metacritic: 96,
    online: 142000,
    price: 1999,
    priceWithSale: 1599,
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/library_hero.jpg",
    thumbnail:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/capsule_616x353.jpg",
  },
  {
    id: 4,
    name: "Cyberpunk 2077",
    genre: "RPG",
    description:
      "Приключенческая ролевая игра в мегаполисе Найт-Сити, охваченном властью и киберимплантами",
    ball: 9.1,
    metacritic: 86,
    online: 98000,
    price: 2499,
    priceWithSale: 1249,
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/library_hero.jpg",
    thumbnail:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/capsule_616x353.jpg",
  },
  {
    id: 5,
    name: "Black Myth: Wukong",
    genre: "Action RPG",
    description:
      "Ролевой боевик по мотивам китайской мифологии и классического романа «Путешествие на Запад»",
    ball: 9.2,
    metacritic: 81,
    online: 215000,
    price: 3599,
    priceWithSale: 2879,
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2358720/library_hero.jpg",
    thumbnail:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2358720/capsule_616x353.jpg",
  },
];

function formatOnline(online: number) {
  if (online >= 1000) {
    return `${(online / 1000).toFixed(1).replace(/\.0$/, "")}K`;
  }
  return String(online);
}

export function HomeHero() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const current = intro[slideIndex];
  const discount = Math.round(
    ((current.price - current.priceWithSale) / current.price) * 100,
  );

  return (
    <div className="flex flex-col xl:flex-row items-stretch gap-6">
        <div className="flex-1 bg-surface border border-border rounded-[18px] overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          <div className="p-7 lg:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                  Игра недели
                </span>
                <span className="bg-panel px-3 py-1 rounded-full text-muted-foreground text-xs font-medium">
                  {current.genre}
                </span>
              </div>

              <h1 className="font-display text-foreground text-3xl lg:text-[40px] font-bold leading-[1.08] tracking-[-0.035em]">
                {current.name}
              </h1>

              <p className="text-muted-foreground text-base mt-4 leading-relaxed max-w-[440px]">
                {current.description}
              </p>

              <div className="flex items-center flex-wrap gap-4 mt-5 text-sm">
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-rating fill-rating" />
                  <span className="text-foreground font-bold">
                    {current.ball}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="bg-success text-primary-foreground text-xs font-bold px-2 py-0.5 rounded-[8px]">
                    {current.metacritic}
                  </span>
                  <span className="text-muted-foreground">Metacritic</span>
                </div>

                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <span className="w-2 h-2 rounded-full bg-online-dot" />
                  <span>{formatOnline(current.online)} онлайн</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-7">
              <button
                type="button"
                className="bg-primary hover:opacity-90 transition-opacity text-primary-foreground text-sm font-semibold px-5 py-3 rounded-[10px] cursor-pointer"
              >
                Открыть страницу
              </button>

              <button
                type="button"
                aria-label="Добавить в избранное"
                className="bg-panel hover:bg-surface-hover border border-border transition-colors p-3 rounded-[10px] cursor-pointer"
              >
                <Heart className="w-5 h-5 text-foreground" />
              </button>

              <div className="bg-panel border border-border rounded-[12px] px-3.5 py-2 flex items-center gap-3">
                <span className="bg-success text-primary-foreground text-xs font-bold px-2.5 py-1 rounded-[8px]">
                  -{discount}%
                </span>
                <div className="flex flex-col leading-tight">
                  <span className="text-xs text-muted-foreground line-through">
                    {current.price.toLocaleString("ru-RU")} ₽
                  </span>
                  <span className="text-sm text-price font-bold">
                    {current.priceWithSale.toLocaleString("ru-RU")} ₽
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 lg:p-5">
            <div className="relative w-full h-full min-h-[260px] rounded-[14px] overflow-hidden bg-panel">
              {failedImages[current.id] ? (
                <GameCover title={current.name} />
              ) : (
                <Image
                  src={current.image}
                  alt={current.name}
                  fill
                  quality={90}
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 800px"
                  priority
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [current.id]: true }))
                  }
                />
              )}
            </div>
          </div>
        </div>

        <div className="xl:w-[320px] shrink-0 flex flex-col gap-2.5">
          {intro.map((item, idx) => {
            const isSelected = idx === slideIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSlideIndex(idx)}
                className={`w-full text-left p-3 rounded-[14px] border transition-colors flex items-center gap-3.5 cursor-pointer ${
                  isSelected
                    ? "bg-surface border-primary"
                    : "bg-surface hover:bg-surface-hover border-border"
                }`}
              >
                <div className="relative w-14 h-14 rounded-[10px] overflow-hidden shrink-0 bg-panel">
                  {failedImages[item.id] ? (
                    <GameCover title={item.name} />
                  ) : (
                    <Image
                      fill
                      quality={90}
                      sizes="112px"
                      alt={item.name}
                      src={item.thumbnail}
                      className="object-cover"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [item.id]: true,
                        }))
                      }
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div
                    className={`text-xs font-medium ${
                      isSelected ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {item.genre}
                  </div>
                  <div className="text-sm font-semibold text-foreground truncate mt-0.5">
                    {item.name}
                  </div>
                </div>
              </button>
            );
          })}
      </div>
    </div>
  );
}
