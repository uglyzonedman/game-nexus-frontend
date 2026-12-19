"use client";

import Image from "next/image";
import { useState } from "react";
import type { DiscountGame } from "@/features/discounts/model/types";
import { GameCover } from "@/shared/ui/GameCover";

interface DiscountCardProps {
  game: DiscountGame;
}

export function DiscountCard({ game }: DiscountCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="group cursor-pointer">
      <div className="relative aspect-[16/9] w-full rounded-[14px] overflow-hidden bg-panel">
        {imageFailed ? (
          <GameCover title={game.name} />
        ) : (
          <Image
            src={game.image}
            alt={game.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            onError={() => setImageFailed(true)}
          />
        )}
        <span className="absolute top-3 left-3 bg-background/90 text-foreground text-xs font-medium px-2.5 py-1 rounded-full leading-none">
          {game.until}
        </span>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <span className="text-[15px] font-bold text-price leading-none">
          {game.priceWithSale.toLocaleString("ru-RU")} ₽
        </span>
        <span className="bg-success text-primary-foreground text-[11px] font-bold px-2 py-0.5 rounded-full leading-none">
          -{game.discount}%
        </span>
        <span className="text-xs text-muted-foreground line-through leading-none">
          {game.price.toLocaleString("ru-RU")} ₽
        </span>
      </div>

      <div className="mt-1.5 text-[15px] font-semibold text-foreground truncate">
        {game.name}
      </div>
    </div>
  );
}
