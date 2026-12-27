'use client';

import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Image from 'next/image';
import { useEffect } from 'react';
import { type IgdbImage, igdbImageUrl } from '@/features/games/model/igdb';

interface ScreenshotLightboxProps {
  title: string;
  screenshots: IgdbImage[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

/** Просмотр скриншотов на весь экран: стрелки листают, Escape закрывает */
export const ScreenshotLightbox = ({
  title,
  screenshots,
  index,
  onIndexChange,
  onClose,
}: ScreenshotLightboxProps) => {
  const showPrevious = () => onIndexChange((index - 1 + screenshots.length) % screenshots.length);
  const showNext = () => onIndexChange((index + 1) % screenshots.length);

  useEffect(() => {
    const count = screenshots.length;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onIndexChange((index + 1) % count);
      if (event.key === 'ArrowLeft') onIndexChange((index - 1 + count) % count);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [index, screenshots.length, onIndexChange, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Просмотр скриншота"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
    >
      <button
        type="button"
        aria-label="Закрыть просмотр"
        onClick={onClose}
        className="absolute inset-0 cursor-default"
      />

      <button
        type="button"
        aria-label="Закрыть"
        onClick={onClose}
        className="absolute top-4 right-4 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
      >
        <X className="size-5" aria-hidden="true" />
      </button>

      {screenshots.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Предыдущий скриншот"
            onClick={showPrevious}
            className="absolute left-4 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Следующий скриншот"
            onClick={showNext}
            className="absolute right-4 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </>
      )}

      <div className="relative z-10 aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-[16px] bg-black">
        <Image
          src={igdbImageUrl(screenshots[index].image_id, 't_1080p')}
          alt={`${title} — скриншот ${index + 1}`}
          fill
          sizes="100vw"
          className="object-contain"
        />
      </div>
    </div>
  );
};
