import { Header } from "@/components/Header";

export default function RootGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <Header />

      <div className="max-w-[1440px] mx-auto w-full h-px bg-[#24305C]" />

      <main>{children}</main>

      <footer></footer>
    </div>
  );
}
