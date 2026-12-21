import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { OnlineFriendsCard } from "@/features/teammates/components/OnlineFriendsCard";
import { TeammateCard } from "@/features/teammates/components/TeammateCard";
import {
  mockOnlineFriends,
  mockTeammates,
} from "@/features/teammates/model/mockTeammates";

export const FindTeammatesSection = () => {
  return (
    <section className="mt-8">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="font-bold text-[28px] text-foreground">
            Найди тиммейта
          </h2>
          <p className="text-muted-foreground text-sm">
            Игроки, которые прямо сейчас ищут компанию
          </p>
        </div>
        <Link
          href="/players"
          className="flex items-center gap-1 text-primary font-semibold text-sm hover:opacity-80 transition-opacity"
        >
          Все игроки <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {mockTeammates.map((teammate) => (
          <TeammateCard key={teammate.id} teammate={teammate} />
        ))}
        <OnlineFriendsCard friends={mockOnlineFriends} />
      </div>
    </section>
  );
};
