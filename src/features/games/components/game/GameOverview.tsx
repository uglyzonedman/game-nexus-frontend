import { GameDescription } from '@/features/games/components/game/GameDescription';
import { GameRequirements } from '@/features/games/components/game/GameRequirements';
import { GameScreenshots } from '@/features/games/components/game/GameScreenshots';
import type { GameDetails } from '@/features/games/model/types';

interface GameOverviewProps {
  game: GameDetails;
}

export const GameOverview = ({ game }: GameOverviewProps) => {
  return (
    <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_360px]">
      <div className="min-w-0">
        <GameDescription game={game} />
        <GameScreenshots game={game} />
      </div>

      <GameRequirements />
    </div>
  );
};
