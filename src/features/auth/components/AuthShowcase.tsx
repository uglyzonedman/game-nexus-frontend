"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { getGameCoverPalette } from "@/shared/lib/game-covers";

const SHOWCASE_GAMES = [
  {
    title: "Clair Obscur: Expedition 33",
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1903340/library_600x900.jpg",
  },
  {
    title: "Hades II",
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1145350/library_600x900.jpg",
  },
  {
    title: "Hollow Knight: Silksong",
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1030300/library_600x900.jpg",
  },
  {
    title: "Cyberpunk 2077",
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/library_600x900.jpg",
  },
  {
    title: "Elden Ring",
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/library_600x900.jpg",
  },
  {
    title: "The Witcher 3: Wild Hunt",
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/library_600x900.jpg",
  },
  {
    title: "Balatro",
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2379780/library_600x900.jpg",
  },
  {
    title: "Stardew Valley",
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/library_600x900.jpg",
  },
];

const SHOWCASE_BENEFITS = [
  "Импорт игр и часов из Steam",
  "Цены в Steam, Epic и GOG и уведомления о скидках",
  "Тир-листы, отзывы и статусы прохождения",
];

export function AuthShowcase() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <div className="w-full">
      <div className="grid grid-cols-4 gap-2.5">
        {SHOWCASE_GAMES.map((game) => {
          const palette = getGameCoverPalette(game.title);

          return (
            <div
              key={game.title}
              className="relative aspect-[3/4] overflow-hidden rounded-[10px] bg-panel"
              style={
                failedImages[game.title]
                  ? { backgroundColor: palette.main }
                  : undefined
              }
            >
              {!failedImages[game.title] && (
                <Image
                  src={game.image}
                  alt={game.title}
                  fill
                  sizes="120px"
                  className="object-cover"
                  onError={() =>
                    setFailedImages((prev) => ({
                      ...prev,
                      [game.title]: true,
                    }))
                  }
                />
              )}
            </div>
          );
        })}
      </div>

      <h2 className="mt-6 font-display text-[20px] font-bold leading-snug tracking-[-0.03em] text-foreground">
        Вся библиотека в одном месте
      </h2>

      <ul className="mt-3.5 space-y-2">
        {SHOWCASE_BENEFITS.map((item) => (
          <li
            key={item}
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            <Check
              className="h-4 w-4 shrink-0 text-foreground"
              strokeWidth={2}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
