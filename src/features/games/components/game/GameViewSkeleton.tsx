export const GameViewSkeleton = () => (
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
