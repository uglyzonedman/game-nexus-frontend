import { Footer } from '@/widgets/footer/Footer';
import { Header } from '@/widgets/header/Header';

export default function RootGroupLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
