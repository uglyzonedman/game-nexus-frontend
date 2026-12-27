"use client";

import { ThemeToggle } from "@/features/theme/components/ToggleTheme";
import { useMe } from "@/features/auth/hooks/useMe";
import { Bell, LogIn, Moon, Search, Sun } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { key: "/catalog", value: "Каталог" },
  { key: "/discounts", value: "Скидки" },
  { key: "/news", value: "Новости" },
  { key: "/tier-lists", value: "Тир-листы" },
];

export function Header() {
  const pathname = usePathname();

  const { data: user } = useMe();

  console.log(user);

  const displayCharEmail = user?.email[0].toUpperCase();

  return (
    <header className="w-full h-[78px] bg-background border-b border-border">
      <div className="max-w-[1440px] mx-auto w-full h-full px-4 sm:px-6 flex items-center justify-between gap-6">
        <Link href="/" className="inline-flex items-center gap-3">
          <span
            aria-hidden="true"
            className="w-[13px] h-[13px] rotate-45 rounded-[3px] bg-primary shrink-0"
          />
          <span className="font-display text-lg text-foreground font-bold tracking-[-0.035em] leading-none">
            gamenexus
          </span>
        </Link>

        <nav className="h-full">
          <ul className="flex items-center gap-7 h-full">
            {links.map((link) => {
              const isActive =
                link.key === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.key);

              return (
                <li key={link.key} className="h-full flex items-center">
                  <Link
                    href={link.key}
                    className={`relative h-full flex items-center text-base font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {link.value}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-full" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="bg-surface border border-border rounded-[10px] px-3.5 py-2 flex items-center gap-2.5 flex-1 max-w-[360px]">
          <Search className="w-4 h-4 shrink-0 text-muted-foreground" />

          <input
            className="bg-transparent text-foreground placeholder:text-muted-foreground text-sm outline-none w-full"
            type="text"
            placeholder="Игры, новости, игроки"
          />

          <button
            type="button"
            className="text-xs text-muted-foreground bg-panel px-1.5 py-0.5 rounded-[6px] border border-border shrink-0"
          >
            /
          </button>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <ThemeToggle />

          <div className="flex items-center gap-3">
            {user != null ? (
              <>
                <button
                  type="button"
                  aria-label="Уведомления"
                  className="bg-surface hover:bg-surface-hover transition-colors p-2.5 border border-border rounded-[10px] cursor-pointer"
                >
                  <Bell className="w-4 h-4 text-foreground" />
                </button>
                <div className="flex items-center gap-3 pl-1">
                  <div className="bg-foreground text-background w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0">
                    <span className="font-display text-base font-bold leading-none">
                      {displayCharEmail}
                    </span>
                  </div>
                  <div className="flex flex-col leading-tight">
                    <span className="text-foreground text-sm font-semibold">
                      void
                    </span>
                    <span className="text-xs text-muted-foreground">
                      42 уровень
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <Link
                href="/login"
                className="bg-foreground text-background hover:opacity-90 transition-opacity h-[38px] px-4 rounded-[10px] inline-flex items-center justify-center gap-2 text-sm font-medium leading-none whitespace-nowrap cursor-pointer"
              >
                <LogIn className="w-4 h-4 shrink-0" />
                <span>Войти</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
