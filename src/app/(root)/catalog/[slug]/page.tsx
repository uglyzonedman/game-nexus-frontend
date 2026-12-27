import { Suspense } from 'react';
import { GameView } from '@/features/games/components/game/GameView';

const GamePage = ({ params }: PageProps<'/catalog/[slug]'>) => {
  return (
    <section className="mx-auto w-full max-w-[1440px] py-8">
      <Suspense fallback={<div className="h-96 animate-pulse rounded-[24px] bg-surface" />}>
        {params.then(({ slug }) => (
          <GameView slug={slug} />
        ))}
      </Suspense>
    </section>
  );
};

export default GamePage;
