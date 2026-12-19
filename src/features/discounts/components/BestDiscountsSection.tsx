import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { DiscountCard } from "@/features/discounts/components/DiscountCard";
import { bestDiscounts } from "@/features/discounts/model/mockDiscounts";

export function BestDiscountsSection() {
  return (
    <section className="mt-8">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="font-bold text-[28px] text-foreground">
            Лучшие скидки сейчас
          </h2>
          <p className="text-muted-foreground text-sm">
            Сравниваем Steam, Epic и GOG каждый час
          </p>
        </div>
        <Link
          href="/discounts"
          className="flex items-center gap-1 text-primary font-semibold text-sm hover:opacity-80 transition-opacity"
        >
          Все <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {bestDiscounts.map((game) => (
          <DiscountCard key={game.id} game={game} />
        ))}
      </div>
    </section>
  );
}
