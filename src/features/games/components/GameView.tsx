'use client';

import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useGame } from '@/features/games/hooks/useGame';
import { GameCover } from '@/shared/ui/GameCover';

interface GameViewProps {
  slug: string;
}

const DEMO_OFFERS = [
  {
    id: 'steam',
    short: 'ST',
    name: 'Steam',
    subtitle: 'Лучшая цена',
    discount: 40,
    oldPrice: 3499,
    price: 2099,
    badgeClass: 'bg-[#1b2838]',
    isBest: true,
  },
  {
    id: 'epic',
    short: 'EG',
    name: 'Epic Games Store',
    subtitle: 'Скидка до 24 дек.',
    discount: 35,
    oldPrice: 3499,
    price: 2269,
    badgeClass: 'bg-[#2a2a2a]',
    isBest: false,
  },
  {
    id: 'gog',
    short: 'GOG',
    name: 'GOG',
    subtitle: 'Скидка',
    discount: 30,
    oldPrice: 3499,
    price: 2449,
    badgeClass: 'bg-[#6c2f96]',
    isBest: false,
  },
] as const;

const PLATFORM_SHORT_NAMES: Record<string, string> = {
  'PC (Microsoft Windows)': 'PC',
  'PlayStation 5': 'PS5',
  'PlayStation 4': 'PS4',
  'Xbox Series X|S': 'Xbox Series',
  'Nintendo Switch': 'Switch',
};

function formatPlatformName(name: string): string {
  return PLATFORM_SHORT_NAMES[name] ?? name;
}

function formatReleaseDate(iso: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

function formatCount(count: number): string {
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`;
  if (count >= 1_000) return `${(count / 1_000).toFixed(1)}K`;
  return count.toLocaleString('ru-RU');
}

function formatPrice(price: number): string {
  return `${price.toLocaleString('ru-RU')} ₽`;
}

function getCriticBadgeClass(score: number): string {
  if (score >= 75) return 'bg-success text-white';
  if (score >= 50) return 'bg-warning text-white';
  return 'bg-danger text-white';
}

const GameViewSkeleton = () => (
  <div className="animate-pulse">
    <div className="h-48 w-full rounded-[20px] bg-surface sm:h-56 lg:h-64" />
    <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-[200px_minmax(0,1fr)_340px] xl:grid-cols-[220px_minmax(0,1fr)_360px]">
      <div className="relative z-10 -mt-24 aspect-[3/4] w-40 rounded-[18px] border-4 border-surface bg-panel sm:-mt-28 sm:w-48 lg:-mt-32 lg:w-full" />
      <div className="space-y-4">
        <div className="flex gap-2">
          <div className="h-6 w-16 rounded-full bg-surface" />
          <div className="h-6 w-20 rounded-full bg-surface" />
          <div className="h-6 w-24 rounded-full bg-surface" />
        </div>
        <div className="h-10 w-72 rounded-[10px] bg-surface" />
        <div className="h-4 w-full max-w-lg rounded bg-surface" />
        <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
          <div className="h-28 rounded-[14px] bg-surface" />
          <div className="h-28 rounded-[14px] bg-surface" />
          <div className="h-28 rounded-[14px] bg-surface" />
        </div>
      </div>
      <div className="h-80 rounded-[18px] bg-surface" />
    </div>
  </div>
);

export const GameView = ({ slug }: GameViewProps) => {
  const { data: game, isLoading, isError } = useGame(slug);
  const [bannerFailed, setBannerFailed] = useState(false);
  const [coverFailed, setCoverFailed] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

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

  const companies = game.data?.involved_companies ?? [];
  const developers = companies
    .filter((item) => item.developer)
    .map((item) => item.company.name)
    .slice(0, 2);
  const publishers = companies
    .filter((item) => item.publisher && !developers.includes(item.company.name))
    .map((item) => item.company.name)
    .slice(0, 2);

  const releaseDate = formatReleaseDate(game.releaseDate);
  const platformLabels = game.platforms.slice(0, 4).map((p) => formatPlatformName(p.name));
  const extraTags = [
    ...(game.data?.themes ?? []).map((t) => t.name),
    ...(game.data?.game_modes ?? []).map((m) => m.name),
  ].slice(0, 3);

  const nexusScore = game.rating != null ? (game.rating / 10).toFixed(1) : null;
  const criticScore =
    game.data?.aggregated_rating != null ? Math.round(game.data.aggregated_rating) : null;
  const steamPercent = game.rating != null ? `${Math.round(game.rating)}%` : '93%';

  const bestOffer = DEMO_OFFERS[0];
  const savings = bestOffer.oldPrice - bestOffer.price;
  const steamUrl = game.steamAppId ? `https://store.steampowered.com/app/${game.steamAppId}` : null;

  return (
    <div>
      {/* Баннер */}
      <div className="relative h-48 w-full overflow-hidden rounded-[20px] bg-gradient-to-br from-primary-soft via-panel to-primary-soft-2 sm:h-56 lg:h-64">
        {game.bannerUrl && !bannerFailed && (
          <Image
            src={game.bannerUrl}
            alt={game.name}
            fill
            priority
            sizes="(max-width: 1440px) 100vw, 1440px"
            className="object-cover"
            onError={() => setBannerFailed(true)}
          />
        )}
      </div>

      {/* Основная сетка: обложка + инфо + блок цен */}
      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-[200px_minmax(0,1fr)_340px] xl:grid-cols-[220px_minmax(0,1fr)_360px]">
        {/* Обложка с нахлёстом на баннер */}
        <div className="relative z-10 -mt-24 aspect-[3/4] w-40 shrink-0 overflow-hidden rounded-[18px] border-4 border-surface bg-panel shadow-md sm:-mt-28 sm:w-48 lg:-mt-32 lg:w-full">
          {game.coverUrl && !coverFailed ? (
            <Image
              src={game.coverUrl}
              alt={game.name}
              fill
              priority
              sizes="(max-width: 1024px) 192px, 220px"
              className="object-cover"
              onError={() => setCoverFailed(true)}
            />
          ) : (
            <GameCover title={game.name} />
          )}
        </div>

        {/* Центральная колонка: теги, название, описание, рейтинги, действия */}
        <div className="min-w-0">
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

          {/* Карточки рейтингов */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-[14px] bg-surface p-4">
              <div className="text-xs text-muted-foreground">GameNexus</div>
              <div className="mt-2 font-display text-2xl font-bold leading-none text-foreground">
                {nexusScore ?? '—'}
              </div>
              <div className="mt-2 text-xs text-muted-foreground">
                {game.ratingCount != null
                  ? `${formatCount(game.ratingCount)} оценок`
                  : 'Нет оценок'}
              </div>
            </div>

            <div className="rounded-[14px] bg-surface p-4">
              <div className="text-xs text-muted-foreground">Metacritic</div>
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
                  <span className="font-display text-2xl font-bold leading-none text-foreground">
                    —
                  </span>
                )}
              </div>
              <div className="mt-2 text-xs text-muted-foreground">
                {game.data?.aggregated_rating_count
                  ? `Критики · ${game.data.aggregated_rating_count}`
                  : 'Критики'}
              </div>
            </div>

            <div className="rounded-[14px] bg-surface p-4">
              <div className="text-xs text-muted-foreground">Steam · демо</div>
              <div className="mt-2 font-display text-2xl font-bold leading-none text-foreground">
                {steamPercent}
              </div>
              <div className="mt-2 text-xs text-muted-foreground">демо-отзывы</div>
            </div>
          </div>

          {/* Кнопки действий */}
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-[12px] bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <span>Добавить в библиотеку</span>
              <ChevronDown className="size-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              className="inline-flex h-11 cursor-pointer items-center rounded-[12px] bg-surface px-4 text-sm font-semibold text-foreground transition-colors hover:bg-surface-hover"
            >
              В тир-лист
            </button>

            <button
              type="button"
              aria-pressed={isFavorite}
              onClick={() => setIsFavorite((prev) => !prev)}
              className={`inline-flex h-11 cursor-pointer items-center rounded-[12px] px-4 text-sm font-semibold transition-colors ${
                isFavorite
                  ? 'bg-primary-soft text-primary'
                  : 'bg-surface text-foreground hover:bg-surface-hover'
              }`}
            >
              {isFavorite ? 'В избранном' : 'В избранное'}
            </button>
          </div>
        </div>

        {/* Правая колонка: где купить выгоднее */}
        <aside className="self-start rounded-[18px] bg-surface p-5">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="font-display text-base font-bold text-foreground">
              Где купить выгоднее
            </h2>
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
                    <div className="truncate text-sm font-semibold text-foreground">
                      {offer.name}
                    </div>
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
            исторический минимум {formatPrice(1749)}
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
      </div>
    </div>
  );
};
