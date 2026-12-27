import { formatPlatformName } from '@/features/games/model/platforms';
import type { GameDetails } from '@/features/games/model/types';
import { formatLongDate } from '@/shared/lib/format';

interface GameInfoProps {
  game: GameDetails;
}

/** Теги, название, описание, разработчик, дата и платформы */
export const GameInfo = ({ game }: GameInfoProps) => {
  const companies = game.data?.involved_companies ?? [];
  const developers = companies
    .filter((item) => item.developer)
    .map((item) => item.company.name)
    .slice(0, 2);
  const publishers = companies
    .filter((item) => item.publisher && !developers.includes(item.company.name))
    .map((item) => item.company.name)
    .slice(0, 2);

  const releaseDate = formatLongDate(game.releaseDate);
  const platformLabels = game.platforms.slice(0, 4).map((p) => formatPlatformName(p.name));
  const extraTags = [
    ...(game.data?.themes ?? []).map((t) => t.name),
    ...(game.data?.game_modes ?? []).map((m) => m.name),
  ].slice(0, 3);

  return (
    <>
      {(game.genres.length > 0 || extraTags.length > 0) && (
        <div className="flex flex-wrap items-center gap-1.5">
          {game.genres.slice(0, 3).map((genre) => (
            <span
              key={genre.id}
              className="rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary"
            >
              {genre.name}
            </span>
          ))}
          {extraTags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {game.name}
      </h1>

      {game.summary && (
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {game.summary}
        </p>
      )}

      {(developers.length > 0 ||
        publishers.length > 0 ||
        releaseDate ||
        platformLabels.length > 0) && (
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          {(developers.length > 0 || publishers.length > 0) && (
            <span>
              {developers.length > 0 && (
                <span className="font-semibold text-foreground">{developers.join(', ')}</span>
              )}
              {developers.length > 0 && publishers.length > 0 && ' · '}
              {publishers.length > 0 && <span>{publishers.join(', ')}</span>}
            </span>
          )}
          {releaseDate && <span>{releaseDate}</span>}
          {platformLabels.length > 0 && <span>{platformLabels.join(', ')}</span>}
        </div>
      )}
    </>
  );
};
