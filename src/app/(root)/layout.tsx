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
      <footer />
    </div>
  );
}
