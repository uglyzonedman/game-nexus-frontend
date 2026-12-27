"use client";

import { Star } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { Game } from "@/features/games/model/types";
import { GameCover } from "@/shared/ui/GameCover";
import { useRouter } from "next/navigation";

interface GameCardProps {
  game: Game;
}

export const GameCard = ({ game }: GameCardProps) => {
  const [imageFailed, setImageFailed] = useState(false);

  const { push } = useRouter();

  // const isFree = game.price === 0;
  const isFree = 0;
  const hasDiscount = false;
  // const hasDiscount = game.priceWithSale != null && game.discount != null;

  return (
    <div
      onClick={() => push(`/catalog/${game.slug}`)}
      className="group cursor-pointer min-w-0"
    >
      <div className="relative aspect-[3/4] w-full rounded-[14px] overflow-hidden bg-panel">
        {imageFailed ? (
          <GameCover title={game.name} />
        ) : (
          <Image
            src={game.coverUrl}
            alt={game.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            onError={() => setImageFailed(true)}
          />
        )}
      </div>

      <div className="mt-3 flex items-center gap-1.5 flex-wrap">
        {isFree ? (
          <span className="text-[15px] font-bold text-price leading-none">
            Бесплатно
          </span>
        ) : hasDiscount ? (
          <>
            {/* <span className="text-[15px] font-bold text-price leading-none">
              {game.priceWithSale?.toLocaleString("ru-RU")} ₽
            </span>
            <span className="bg-success text-primary-foreground text-[11px] font-bold px-1.5 py-0.5 rounded-full leading-none">
              -{game.discount}%
            </span>
            <span className="text-xs text-muted-foreground line-through leading-none">
              {game.price.toLocaleString("ru-RU")} ₽
            </span> */}
          </>
        ) : (
          <span className="text-[15px] font-bold text-price leading-none">
            {/* {game.price.toLocaleString("ru-RU")} ₽ */}
          </span>
        )}
      </div>

      <div className="mt-1.5 text-[14px] font-semibold text-foreground truncate">
        {game.name}
      </div>

      <div className="mt-1 flex items-center gap-1.5 text-xs min-w-0">
        <div className="flex items-center gap-1 shrink-0">
          <Star className="w-3.5 h-3.5 text-rating fill-rating" />
          <span className="font-bold text-foreground">
            {(game.rating / 10).toFixed(1)}
          </span>
        </div>
        <span className="text-muted-foreground truncate">
          {/* {game.genres.join(" · ")} */}
        </span>
      </div>
    </div>
  );
};
