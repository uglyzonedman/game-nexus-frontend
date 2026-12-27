import type { GameDetails } from '@/features/games/model/types';
import { formatCount } from '@/shared/lib/format';

interface GameRatingsProps {
  game: GameDetails;
}

const getCriticBadgeClass = (score: number): string => {
  if (score >= 75) return 'bg-success text-white';
  if (score >= 50) return 'bg-warning text-white';
  return 'bg-danger text-white';
};

export const GameRatings = ({ game }: GameRatingsProps) => {
  const nexusScore = game.rating != null ? (game.rating / 10).toFixed(1) : null;
  const criticScore =
    game.data?.aggregated_rating != null ? Math.round(game.data.aggregated_rating) : null;
  const steamPercent = game.rating != null ? `${Math.round(game.rating)}%` : null;

  return (
    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
      <div className="rounded-[14px] bg-surface p-4">
        <div className="text-xs text-muted-foreground">GameNexus</div>
        <div className="mt-2 font-display text-2xl font-bold leading-none text-foreground">
          {nexusScore ?? '—'}
        </div>
        <div className="mt-2 text-xs text-muted-foreground">
          {game.ratingCount != null ? `${formatCount(game.ratingCount)} оценок` : 'Нет оценок'}
        </div>
      </div>

      <div className="rounded-[14px] bg-surface p-4">
        <div className="text-xs text-muted-foreground">Критики</div>
        <div className="mt-2">
          {criticScore != null ? (
            <span
              className={`inline-flex items-center justify-center rounded-[8px] px-2.5 py-1 font-display text-lg font-bold leading-none ${getCriticBadgeClass(
                criticScore,
              )}`}
            >
              {criticScore}
            </span>
          ) : (
            <span className="font-display text-2xl font-bold leading-none text-foreground">—</span>
          )}
        </div>
        <div className="mt-2 text-xs text-muted-foreground">
          {game.data?.aggregated_rating_count
            ? `Оценок: ${game.data.aggregated_rating_count}`
            : 'Нет оценок'}
        </div>
      </div>

      <div className="rounded-[14px] bg-surface p-4">
        <div className="text-xs text-muted-foreground">Steam · демо</div>
        <div className="mt-2 font-display text-2xl font-bold leading-none text-foreground">
          {steamPercent ?? '—'}
        </div>
        <div className="mt-2 text-xs text-muted-foreground">демо-отзывы</div>
      </div>
    </div>
  );
};
