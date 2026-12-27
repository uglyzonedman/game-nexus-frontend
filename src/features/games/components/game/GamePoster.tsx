'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { GameDetails } from '@/features/games/model/types';
import { GameCover } from '@/shared/ui/GameCover';

interface GamePosterProps {
  game: GameDetails;
}

/** Обложка с нахлёстом на баннер */
export const GamePoster = ({ game }: GamePosterProps) => {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative z-10 -mt-24 aspect-[3/4] w-40 shrink-0 overflow-hidden rounded-[18px] border-4 border-surface bg-panel shadow-md sm:-mt-28 sm:w-48 lg:-mt-32 lg:w-full">
      {game.coverUrl && !failed ? (
        <Image
          src={game.coverUrl}
          alt={game.name}
          fill
          priority
          sizes="(max-width: 1024px) 192px, 220px"
          className="object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <GameCover title={game.name} />
      )}
    </div>
  );
};
