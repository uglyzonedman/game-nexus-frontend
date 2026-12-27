import { DEMO_REQUIREMENTS } from '@/features/games/model/mockRequirements';

export const GameRequirements = () => {
  return (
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
  );
};
