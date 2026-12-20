import {
  ArrowRight,
  Coins,
  Flag,
  Gem,
  GraduationCap,
  IdCard,
  type LucideIcon,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { MarketDealCard } from "@/features/market/components/MarketDealCard";
import { mockMarketCategories } from "@/features/market/model/mockCategories";
import { mockMarketDeals } from "@/features/market/model/mockDeals";
import type { MarketCategoryIcon } from "@/features/market/model/types";

const categoryIcons: Record<MarketCategoryIcon, LucideIcon> = {
  boosting: TrendingUp,
  items: Gem,
  currency: Coins,
  accounts: IdCard,
  coaching: GraduationCap,
  carry: Flag,
};

export const TopMarketDealsSection = () => {
  return (
    <section className="mt-8">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="font-bold text-[28px] text-foreground">
            Маркет игроков
          </h2>
          <p className="text-muted-foreground text-sm">
            Бустинг, предметы, валюта и коучинг — оплата через безопасную сделку
          </p>
        </div>
        <Link
          href="/market"
          className="flex items-center gap-1 text-primary font-semibold text-sm hover:opacity-80 transition-opacity"
        >
          Весь маркет <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
        {mockMarketCategories.map((category) => {
          const Icon = categoryIcons[category.icon];

          return (
            <Link
              key={category.id}
              href={`/market/${category.slug}`}
              className="flex items-center gap-3 p-4 rounded-[14px] bg-surface hover:bg-surface-hover border border-border transition-colors min-w-0"
            >
              <div
                className={`w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0 ${category.iconBg}`}
              >
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-foreground truncate">
                  {category.title}
                </div>
                <div className="text-xs text-muted-foreground truncate">
                  {category.offersCount.toLocaleString("ru-RU")} предложений
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {mockMarketDeals.map((deal) => (
          <MarketDealCard key={deal.id} deal={deal} />
        ))}
      </div>

      <div className="mt-5 bg-primary-soft border border-primary/25 rounded-[16px] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
          <p className="text-sm text-foreground">
            <span className="font-semibold">Безопасная сделка.</span>{" "}
            <span className="text-muted-foreground">
              Деньги замораживаются на GameNexus, и продавец получает их только
              после вашего подтверждения.
            </span>
          </p>
        </div>

        <Link
          href="/market/sell"
          className="shrink-0 inline-flex items-center justify-center bg-primary hover:opacity-90 transition-opacity text-primary-foreground text-sm font-semibold px-5 py-2.5 rounded-[10px]"
        >
          Начать продавать
        </Link>
      </div>
    </section>
  );
};
