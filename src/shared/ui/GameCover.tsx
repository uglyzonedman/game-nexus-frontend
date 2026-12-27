import { getGameCoverPalette } from '@/shared/lib/game-covers';

interface GameCoverProps {
  title: string;
  className?: string;
}

export const GameCover = ({ title, className = '' }: GameCoverProps) => {
  const palette = getGameCoverPalette(title);

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none ${className}`}
      style={{ backgroundColor: palette.main }}
    >
      <div
        className="absolute inset-x-0 bottom-0 h-[34%] px-4 py-3 flex items-center border-t-2"
        style={{
          backgroundColor: palette.bg,
          borderColor: palette.main,
        }}
      >
        <span
          className="font-display font-bold tracking-[-0.035em] text-sm sm:text-base leading-tight line-clamp-2"
          style={{ color: palette.hi }}
        >
          {title}
        </span>
      </div>
    </div>
  );
};
