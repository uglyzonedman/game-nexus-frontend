"use client";

import { Clock, Star } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { MarketDeal } from "@/features/market/model/types";
import { GameCover } from "@/shared/ui/GameCover";

interface MarketDealCardProps {
  deal: MarketDeal;
}

export function MarketDealCard({ deal }: MarketDealCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="group cursor-pointer bg-surface hover:bg-surface-hover border border-border rounded-[16px] p-4 flex flex-col transition-colors min-w-0">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative w-10 h-10 rounded-[10px] overflow-hidden shrink-0 bg-panel">
            {deal.gameImage && !imageFailed ? (
              <Image
                src={deal.gameImage}
                alt={deal.game}
                fill
                sizes="80px"
                className="object-cover"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <GameCover title={deal.game} />
            )}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-foreground truncate">
              {deal.game}
            </div>
            <div className="text-xs text-muted-foreground truncate">
              {deal.category}
            </div>
          </div>
        </div>

        {deal.badge && (
          <span className="shrink-0 bg-panel border border-border text-primary text-[11px] font-semibold px-2.5 py-1 rounded-full leading-none">
            {deal.badge}
          </span>
        )}
      </div>

      <h3 className="mt-4 text-[15px] font-semibold text-foreground leading-snug line-clamp-2">
        {deal.title}
      </h3>

      <div className="mt-auto pt-4">
        <div className="flex items-center gap-2.5">
          <div className="relative shrink-0">
            <div
              className={`w-8 h-8 rounded-[8px] flex items-center justify-center text-white text-xs font-bold ${deal.seller.avatarBg}`}
            >
              {deal.seller.initial}
            </div>
            {deal.seller.isOnline && (
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-online-dot border-2 border-surface" />
            )}
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-foreground truncate">
              {deal.seller.name}
            </div>
            <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
              <Star className="w-3 h-3 text-rating fill-rating shrink-0" />
              <span className="truncate">
                {deal.seller.rating} ·{" "}
                {deal.seller.salesCount.toLocaleString("ru-RU")} продаж
              </span>
            </div>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-border/60 flex items-center justify-between gap-2">
          <span className="font-display text-base font-bold text-price leading-none tracking-[-0.02em]">
            {deal.priceLabel}
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
            <Clock className="w-3.5 h-3.5" />
            {deal.deliveryTime}
          </span>
        </div>
      </div>
    </article>
  );
}
