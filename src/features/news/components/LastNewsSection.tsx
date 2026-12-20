import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { FeaturedNewsCard } from "@/features/news/components/FeaturedNewsCard";
import { mockNews } from "@/features/news/model/mockNews";

export const LastNewsSection = () => {
  return (
    <section className="mt-8">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="font-bold text-[28px] text-foreground">
            Свежие новости
          </h2>
        </div>
        <Link
          href="/discounts"
          className="flex items-center gap-1 text-primary font-semibold text-sm hover:opacity-80 transition-opacity"
        >
          Все <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
        <FeaturedNewsCard article={mockNews[0]} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {mockNews.slice(1, 5).map((article) => (
            <FeaturedNewsCard
              key={article.id}
              article={article}
              variant="compact"
            />
          ))}
        </div>
      </div>
    </section>
  );
};
