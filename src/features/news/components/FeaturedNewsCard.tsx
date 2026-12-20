"use client";

import Image from "next/image";
import { useState } from "react";
import type { NewsItem } from "@/features/news/model/types";
import { GameCover } from "@/shared/ui/GameCover";

interface FeaturedNewsCardProps {
  article: NewsItem;
  variant?: "featured" | "compact";
}

export function FeaturedNewsCard({
  article,
  variant = "featured",
}: FeaturedNewsCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const isCompact = variant === "compact";

  return (
    <article className="group cursor-pointer bg-surface border border-border rounded-[18px] overflow-hidden h-full flex flex-col">
      <div
        className={`relative w-full overflow-hidden bg-panel ${
          isCompact ? "aspect-[16/9]" : "flex-1 min-h-[260px]"
        }`}
      >
        {imageFailed ? (
          <GameCover title={article.title} />
        ) : (
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes={
              isCompact
                ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                : "(max-width: 1024px) 100vw, 50vw"
            }
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            onError={() => setImageFailed(true)}
          />
        )}
      </div>

      <div className={isCompact ? "p-4 flex flex-col flex-1" : "p-6"}>
        <span className="text-xs font-semibold text-primary">
          {article.category}
        </span>

        <h3
          className={
            isCompact
              ? "mt-1.5 text-[15px] font-bold leading-snug text-foreground line-clamp-2"
              : "mt-2 text-2xl sm:text-[26px] font-bold leading-snug text-foreground"
          }
        >
          {article.title}
        </h3>

        {!isCompact && (
          <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
            {article.description}
          </p>
        )}

        <div
          className={`flex items-center gap-1.5 flex-wrap text-xs text-muted-foreground ${
            isCompact ? "mt-auto pt-2" : "mt-4"
          }`}
        >
          <span>{article.publishedAt}</span>
          <span>·</span>
          <span>{article.readTime}</span>
          {!isCompact && (
            <>
              <span>·</span>
              <span>{article.commentsCount} комментариев</span>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
