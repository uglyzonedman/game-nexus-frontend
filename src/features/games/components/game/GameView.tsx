'use client';

import { useState } from 'react';
import { GameActions } from '@/features/games/components/game/GameActions';
import { GameBanner } from '@/features/games/components/game/GameBanner';
import { GameInfo } from '@/features/games/components/game/GameInfo';
import { GameOffers } from '@/features/games/components/game/GameOffers';
import { GameOverview } from '@/features/games/components/game/GameOverview';
import { GamePoster } from '@/features/games/components/game/GamePoster';
import { GameRatings } from '@/features/games/components/game/GameRatings';
import { type GameTab, GameTabs } from '@/features/games/components/game/GameTabs';
import { GameViewSkeleton } from '@/features/games/components/game/GameViewSkeleton';
import { useGame } from '@/features/games/hooks/useGame';

interface GameViewProps {
  slug: string;
}

export const GameView = ({ slug }: GameViewProps) => {
  const { data: game, isLoading, isError } = useGame(slug);
  const [activeTab, setActiveTab] = useState<GameTab>('overview');

  if (isLoading) return <GameViewSkeleton />;

  if (isError || !game) {
    return (
      <div className="rounded-[20px] bg-surface p-10 text-center">
        <p className="font-display text-lg font-bold text-foreground">Игра не найдена</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Не удалось загрузить информацию об игре. Попробуйте обновить страницу.
        </p>
      </div>
    );
  }

  return (
    <div>
      <GameBanner game={game} />

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-[200px_minmax(0,1fr)_340px] xl:grid-cols-[220px_minmax(0,1fr)_360px]">
        <GamePoster game={game} />

        <div className="min-w-0">
          <GameInfo game={game} />
          <GameRatings game={game} />
          <GameActions />
        </div>

        <GameOffers game={game} />
      </div>

      <GameTabs value={activeTab} onChange={setActiveTab} />

      {activeTab === 'overview' && <GameOverview game={game} />}
    </div>
  );
};
