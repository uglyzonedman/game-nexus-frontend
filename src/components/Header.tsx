import Link from "next/link";
import { Bell, Search, Sun } from "lucide-react";

const links = [
  {
    key: "/",
    value: "Каталог",
  },
  {
    key: "/discounts",
    value: "Скидки",
  },
  {
    key: "/news",
    value: "Новости",
  },
  {
    key: "/tier-lists",
    value: "Тир-листы",
  },
];

export function Header() {
  return (
    <header className="max-w-[1440px] mx-auto w-full  py-4 flex items-center justify-between gap-6">
      <div className="flex items-center shrink-0">
        <h3 className="text-2xl text-[#EEF2FF] font-bold tracking-tight">
          gamenexus
        </h3>
      </div>
      <nav>
        <ul className="flex items-center gap-7">
          {links.map((link) => (
            <li key={link.key}>
              <Link
                className="text-[#8C9AC2] hover:text-[#F2EFE8] transition-colors text-base font-normal whitespace-nowrap"
                href={link.key}
              >
                {link.value}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="bg-[#0F1733] border border-[#24305C] rounded-[10px] px-3.5 py-2 flex items-center gap-2.5 flex-1 max-w-[360px]">
        <Search className="w-4 h-4 shrink-0" color="#8C9AC2" />

        <input
          className="bg-transparent text-[#888EA1] placeholder:text-[#8E8C88] text-sm outline-none w-full"
          type="text"
          placeholder="Игры, новости, игроки"
        />

        <button
          type="button"
          className="text-xs text-[#8C9AC2] bg-[#0F1733] px-1.5 py-0.5 rounded border border-[#24305C] shrink-0"
        >
          /
        </button>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          className="bg-[#0F1733] hover:bg-[#23211E] transition-colors p-2.5 border border-[#24305C] rounded-[10px] cursor-pointer"
        >
          <Sun className="w-4 h-4" color="#EEF2FF" />
        </button>

        <button
          type="button"
          className="bg-[#0F1733] hover:bg-[#23211E] transition-colors p-2.5 border border-[#24305C] rounded-[10px] cursor-pointer"
        >
          <Bell className="w-4 h-4" color="#F2EFE8" />
        </button>

        <div className="flex items-center gap-3 pl-1">
          <div className="bg-[#EEF2FF] w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0">
            <span className="text-[#070B1F] text-lg font-bold leading-none">
              N
            </span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-[#EEF2FF] text-sm font-semibold">void</span>
            <span className="text-xs text-[#8C9AC2]">42 уровень</span>
          </div>
        </div>
      </div>
    </header>
  );
}
