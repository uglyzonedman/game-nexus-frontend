import { DEMO_LOWEST_PRICE, DEMO_OFFERS } from '@/features/games/model/mockOffers';
import type { GameDetails } from '@/features/games/model/types';
import { formatPrice } from '@/shared/lib/format';

interface GameOffersProps {
  game: GameDetails;
}

/** Где купить выгоднее */
export const GameOffers = ({ game }: GameOffersProps) => {
  const bestOffer = DEMO_OFFERS[0];
  const savings = bestOffer.oldPrice - bestOffer.price;
  const steamUrl = game.steamAppId ? `https://store.steampowered.com/app/${game.steamAppId}` : null;

  return (
    <aside className="self-start rounded-[18px] bg-surface p-5">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="font-display text-base font-bold text-foreground">Где купить выгоднее</h2>
        <span className="text-xs text-muted-foreground">демо-цены</span>
      </div>

      <div className="mt-4 space-y-2.5">
        {DEMO_OFFERS.map((offer) => (
          <div
            key={offer.id}
            className={`flex items-center justify-between gap-3 rounded-[12px] p-3 ${
              offer.isBest
                ? 'border-[1.5px] border-success bg-surface'
                : 'bg-panel/60 dark:bg-panel/50'
            }`}
          >
            <div className="flex min-w-0 items-center gap-3">
              <span
                className={`flex size-9 shrink-0 items-center justify-center rounded-[10px] text-[11px] font-bold text-white ${offer.badgeClass}`}
              >
                {offer.short}
              </span>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-foreground">{offer.name}</div>
                <div className="truncate text-xs text-muted-foreground">{offer.subtitle}</div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <span className="rounded-full bg-success px-2 py-0.5 text-xs font-bold text-white">
                -{offer.discount}%
              </span>
              <div className="text-right leading-tight">
                <div className="text-[11px] text-muted-foreground line-through">
                  {formatPrice(offer.oldPrice)}
                </div>
                <div className="whitespace-nowrap text-sm font-bold text-price">
                  {formatPrice(offer.price)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-3.5 text-xs text-muted-foreground">
        Экономия <span className="font-semibold text-foreground">{formatPrice(savings)}</span> ·
        исторический минимум {formatPrice(DEMO_LOWEST_PRICE)}
      </p>

      {steamUrl ? (
        <a
          href={steamUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3.5 flex h-11 w-full items-center justify-center rounded-[12px] bg-primary text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Купить в Steam
        </a>
      ) : (
        <button
          type="button"
          className="mt-3.5 flex h-11 w-full cursor-pointer items-center justify-center rounded-[12px] bg-primary text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Купить в Steam
        </button>
      )}
    </aside>
  );
};
