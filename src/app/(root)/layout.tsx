import { Suspense } from 'react';
import { Footer } from '@/widgets/footer/Footer';
import { Header } from '@/widgets/header/Header';

const RootGroupLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-1 flex-col">
      {/* Header читает usePathname: на динамических маршрутах путь неизвестен при пререндере */}
      <Suspense fallback={<div className="h-[78px] border-b border-border bg-background" />}>
        <Header />
      </Suspense>
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};

export default RootGroupLayout;
