"use client";

import { MessageSquare } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { TeammatePost } from "@/features/teammates/model/types";
import { GameCover } from "@/shared/ui/GameCover";

interface TeammateCardProps {
  teammate: TeammatePost;
}

export function TeammateCard({ teammate }: TeammateCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="bg-surface border border-border rounded-[16px] p-4 flex flex-col min-w-0">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative shrink-0">
            <div
              className={`w-11 h-11 rounded-[12px] flex items-center justify-center text-white text-lg font-display font-bold ${teammate.avatarBg}`}
            >
              {teammate.initial}
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-online-dot border-2 border-surface" />
          </div>

          <div className="min-w-0">
            <div className="text-sm font-semibold text-foreground truncate">
              {teammate.username}
            </div>
            <div className="text-xs text-online-dot truncate mt-0.5">
              {teammate.status}
            </div>
          </div>
        </div>

        <div className="relative w-10 h-10 rounded-[10px] overflow-hidden shrink-0 bg-panel">
          {teammate.gameImage && !imageFailed ? (
            <Image
              src={teammate.gameImage}
              alt={teammate.game}
              fill
              sizes="80px"
              className="object-cover"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <GameCover title={teammate.game} />
          )}
        </div>
      </div>

      <div className="mt-4 bg-panel rounded-[10px] px-3 py-2 flex items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-foreground truncate">
          {teammate.game}
        </span>
        <span className="font-semibold text-primary shrink-0">
          {teammate.rank}
        </span>
      </div>

      <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-3">
        {teammate.bio}
      </p>

      <div className="mt-auto pt-4">
        <div className="flex flex-wrap gap-1.5">
          {teammate.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-medium text-foreground bg-panel border border-border px-2.5 py-1 rounded-full leading-none"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-3.5 flex items-center gap-2">
          <button
            type="button"
            className="flex-1 bg-primary hover:opacity-90 transition-opacity text-primary-foreground text-sm font-semibold py-2.5 rounded-[10px] cursor-pointer"
          >
            Добавить в друзья
          </button>
          <button
            type="button"
            aria-label={`Написать ${teammate.username}`}
            className="bg-panel hover:bg-surface-hover border border-border transition-colors p-2.5 rounded-[10px] cursor-pointer shrink-0"
          >
            <MessageSquare className="w-4 h-4 text-foreground" />
          </button>
        </div>
      </div>
    </article>
  );
}
