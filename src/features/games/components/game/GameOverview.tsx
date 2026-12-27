'use client';

import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import type { GameDetails } from '@/features/games/model/types';

interface GameOverviewProps {
  game: GameDetails;
}

const DEMO_REQUIREMENTS = [
  { label: 'ОС', value: 'Windows 10 64-bit' },
  { label: 'Процессор', value: 'Intel Core i5-8400 / Ryzen 3 3300X' },
  { label: 'Память', value: '12 ГБ ОЗУ' },
  { label: 'Видеокарта', value: 'GTX 1060 / RX 580' },
  { label: 'Место', value: '60 ГБ SSD' },
] as const;

function igdbImageUrl(imageId: string, size: 't_screenshot_big' | 't_1080p' = 't_screenshot_big') {
  return `https://images.igdb.com/igdb/image/upload/${size}/${imageId}.jpg`;
}

export const GameOverview = ({ game }: GameOverviewProps) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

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

  const screenshots =
    game.data?.screenshots && game.data.screenshots.length > 0
      ? game.data.screenshots
      : (game.data?.artworks ?? []);

  const visibleScreenshots = screenshots.slice(0, 3);
  const extraScreenshotsCount = Math.max(screenshots.length - 3, 0);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxIndex(null);
      if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % screenshots.length));
      }
      if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + screenshots.length) % screenshots.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, screenshots.length]);

  return (
    <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_360px]">
      {/* Левая колонка: Об игре + Скриншоты */}
      <div className="min-w-0">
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

        <section className="mt-8">
          <h2 className="font-display text-xl font-bold text-foreground">Скриншоты</h2>

          {visibleScreenshots.length > 0 ? (
            <div
              className={`mt-4 grid gap-3 ${
                visibleScreenshots.length === 1
                  ? 'grid-cols-1'
                  : visibleScreenshots.length === 2
                    ? 'grid-cols-1 sm:grid-cols-2'
                    : 'grid-cols-1 sm:grid-cols-3 sm:grid-rows-2'
              }`}
            >
              {visibleScreenshots.map((shot, index) => {
                const isHero = visibleScreenshots.length >= 3 && index === 0;
                const isLastWithMore = index === 2 && extraScreenshotsCount > 0;

                return (
                  <button
                    key={shot.id}
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className={`group relative cursor-pointer overflow-hidden rounded-[14px] bg-surface text-left outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isHero
                        ? 'aspect-[16/10] sm:col-span-2 sm:row-span-2 sm:aspect-auto sm:min-h-[320px]'
                        : 'aspect-[16/9]'
                    }`}
                  >
                    <Image
                      src={igdbImageUrl(shot.image_id, 't_screenshot_big')}
                      alt={`${game.name} — скриншот ${index + 1}`}
                      fill
                      sizes={
                        isHero ? '(max-width: 640px) 100vw, 60vw' : '(max-width: 640px) 100vw, 30vw'
                      }
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    {isLastWithMore && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/50 transition-colors group-hover:bg-black/40">
                        <span className="font-display text-lg font-bold text-white">
                          +{extraScreenshotsCount}
                        </span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-4 rounded-[14px] bg-surface p-8 text-center text-sm text-muted-foreground">
              Скриншоты пока не добавлены
            </div>
          )}
        </section>
      </div>

      {/* Правая колонка: Системные требования */}
      <aside className="self-start">
        <h2 className="font-display text-xl font-bold text-foreground">Системные требования</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Примерные, для макета. Точные — на странице игры в магазине.
        </p>

        <dl className="mt-3.5 space-y-3.5 rounded-[16px] bg-surface p-5 text-sm">
          {DEMO_REQUIREMENTS.map(({ label, value }) => (
            <div key={label} className="grid grid-cols-[100px_minmax(0,1fr)] gap-3">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-medium text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      </aside>

      {/* Лайтбокс для просмотра скриншотов */}
      {lightboxIndex !== null && screenshots[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Просмотр скриншота"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
        >
          <button
            type="button"
            aria-label="Закрыть просмотр"
            onClick={() => setLightboxIndex(null)}
            className="absolute inset-0 cursor-default"
          />

          <button
            type="button"
            aria-label="Закрыть"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="size-5" aria-hidden="true" />
          </button>

          {screenshots.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Предыдущий скриншот"
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + screenshots.length) % screenshots.length)
                }
                className="absolute left-4 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Следующий скриншот"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % screenshots.length)}
                className="absolute right-4 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </>
          )}

          <div className="relative z-10 aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-[16px] bg-black">
            <Image
              src={igdbImageUrl(screenshots[lightboxIndex].image_id, 't_1080p')}
              alt={`${game.name} — скриншот ${lightboxIndex + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};
