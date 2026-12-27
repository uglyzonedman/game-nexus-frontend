import type { GameDetails } from '@/features/games/model/types';

interface GameDescriptionProps {
  game: GameDetails;
}

export const GameDescription = ({ game }: GameDescriptionProps) => {
  const summary = game.summary ?? game.data?.summary ?? null;
  const storyline =
    game.data?.storyline && game.data.storyline !== summary ? game.data.storyline : null;

  const highlights = Array.from(
    new Set([
      ...(game.data?.themes ?? []).map((item) => item.name),
      ...(game.data?.game_modes ?? []).map((item) => item.name),
      ...(game.data?.player_perspectives ?? []).map((item) => item.name),
    ]),
  ).slice(0, 6);

  return (
    <section>
      <h2 className="font-display text-xl font-bold text-foreground">Об игре</h2>

      {summary || storyline ? (
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-foreground/90">
          {summary && <p>{summary}</p>}
          {storyline && <p className="text-muted-foreground">{storyline}</p>}
        </div>
      ) : (
        <p className="mt-3 text-sm text-muted-foreground">Описание игры пока не добавлено.</p>
      )}

      {highlights.length > 0 && (
        <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-1.5 text-sm text-foreground sm:grid-cols-2">
          {highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="text-muted-foreground" aria-hidden="true">
                •
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
