import { CatalogView } from '@/features/games/components/catalog/CatalogView';

const CatalogPage = () => {
  return (
    <section className="mx-auto w-full max-w-[1440px] py-8">
      <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Каталог игр
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">24 игры</span> · цены в Steam, Epic Games
        Store и GOG
      </p>

      <CatalogView />
    </section>
  );
};

export default CatalogPage;
