'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { GameDetails } from '@/features/games/model/types';

interface GameBannerProps {
  game: GameDetails;
}

export const GameBanner = ({ game }: GameBannerProps) => {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative h-48 w-full overflow-hidden rounded-[20px] bg-gradient-to-br from-primary-soft via-panel to-primary-soft-2 sm:h-56 lg:h-64">
      {game.bannerUrl && !failed && (
        <Image
          src={game.bannerUrl}
          alt={game.name}
          fill
          priority
          sizes="(max-width: 1440px) 100vw, 1440px"
          className="object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
};
