'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ScreenshotLightbox } from '@/features/games/components/game/ScreenshotLightbox';
import { igdbImageUrl } from '@/features/games/model/igdb';
import type { GameDetails } from '@/features/games/model/types';

interface GameScreenshotsProps {
  game: GameDetails;
}

export const GameScreenshots = ({ game }: GameScreenshotsProps) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const screenshots =
    game.data?.screenshots && game.data.screenshots.length > 0
      ? game.data.screenshots
      : (game.data?.artworks ?? []);

  const visibleScreenshots = screenshots.slice(0, 3);
  const extraScreenshotsCount = Math.max(screenshots.length - 3, 0);

  return (
    <>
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

      {lightboxIndex !== null && screenshots[lightboxIndex] && (
        <ScreenshotLightbox
          title={game.name}
          screenshots={screenshots}
          index={lightboxIndex}
          onIndexChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
};
