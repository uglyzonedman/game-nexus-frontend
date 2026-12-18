import Link from "next/link";

export default function RootGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <header className="max-w-[1360px] mx-auto w-full">
        <div>
          <h3>GameNexus</h3>
          <div>
            <h3>Change theme</h3>
          </div>
        </div>
        <nav>
          <ul>
            <li>
              <Link href={"/"}>Каталог</Link>
            </li>
            <li>
              <Link href={"/"}>Каталог</Link>
            </li>
            <li>
              <Link href={"/"}>Каталог</Link>
            </li>
            <li>
              <Link href={"/"}>Каталог</Link>
            </li>
          </ul>
        </nav>
        <div>Input bydet</div>

        <div>
          <button>notifications</button>
          <div>
            <div>A</div>
            <div>
              <h3>test</h3>
              <span>42 lvl</span>
            </div>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer></footer>
    </div>
  );
}
