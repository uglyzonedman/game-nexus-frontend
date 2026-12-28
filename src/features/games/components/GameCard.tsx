'use client';

import { Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import type { Game } from '@/features/games/model/types';
import { formatUsdPrice } from '@/shared/lib/format';
import { GameCover } from '@/shared/ui/GameCover';

interface GameCardProps {
  game: Game;
}

export const GameCard = ({ game }: GameCardProps) => {
  const [imageFailed, setImageFailed] = useState(false);

  const { bestPrice } = game;
  const isFree = bestPrice !== null && bestPrice.salePrice === 0;
  const discount =
    bestPrice !== null && bestPrice.normalPrice > 0 && bestPrice.salePrice < bestPrice.normalPrice
      ? Math.round(((bestPrice.normalPrice - bestPrice.salePrice) / bestPrice.normalPrice) * 100)
      : 0;
  const hasDiscount = discount > 0;

  return (
    <Link href={`/catalog/${game.slug}`} className="group block min-w-0">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[14px] bg-panel">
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

      <div className="mt-3 flex min-h-5 flex-wrap items-center gap-1.5">
        {bestPrice === null ? (
          <span className="text-xs font-medium leading-none text-muted-foreground">Нет цены</span>
        ) : isFree ? (
          <>
            <span className="text-[15px] font-bold leading-none text-price">Бесплатно</span>
            {hasDiscount && (
              <>
                <span className="rounded-full bg-success px-1.5 py-0.5 text-[11px] font-bold leading-none text-primary-foreground">
                  -{discount}%
                </span>
                <span className="text-xs leading-none text-muted-foreground line-through">
                  {formatUsdPrice(bestPrice.normalPrice)}
                </span>
              </>
            )}
          </>
        ) : hasDiscount ? (
          <>
            <span className="text-[15px] font-bold leading-none text-price">
              {formatUsdPrice(bestPrice.salePrice)}
            </span>
            <span className="rounded-full bg-success px-1.5 py-0.5 text-[11px] font-bold leading-none text-primary-foreground">
              -{discount}%
            </span>
            <span className="text-xs leading-none text-muted-foreground line-through">
              {formatUsdPrice(bestPrice.normalPrice)}
            </span>
          </>
        ) : (
          <span className="text-[15px] font-bold leading-none text-price">
            {formatUsdPrice(bestPrice.salePrice)}
          </span>
        )}
      </div>

      <div className="mt-1.5 truncate text-[14px] font-semibold text-foreground">{game.name}</div>

      <div className="mt-1 flex min-w-0 items-center gap-1.5 text-xs">
        <div className="flex shrink-0 items-center gap-1">
          <Star className="h-3.5 w-3.5 fill-rating text-rating" />
          <span className="font-bold text-foreground">{(game.rating / 10).toFixed(1)}</span>
        </div>
        <span className="truncate text-muted-foreground">{/* {game.genres.join(" · ")} */}</span>
      </div>
    </Link>
  );
};
