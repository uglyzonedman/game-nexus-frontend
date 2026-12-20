import { Footer } from "@/widgets/footer/Footer";
import { Header } from "@/widgets/header/Header";

export default function RootGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
