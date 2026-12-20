import Link from "next/link";
import type { OnlineFriend } from "@/features/teammates/model/types";

interface OnlineFriendsCardProps {
  friends: OnlineFriend[];
}

export function OnlineFriendsCard({ friends }: OnlineFriendsCardProps) {
  return (
    <aside className="bg-surface border border-border rounded-[16px] p-4 flex flex-col min-w-0">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-foreground">
          Друзья онлайн · {friends.length}
        </h3>
        <Link
          href="/friends"
          className="text-xs font-semibold text-primary hover:opacity-80 transition-opacity shrink-0"
        >
          Все
        </Link>
      </div>

      <ul className="mt-3 flex flex-col gap-2.5 flex-1">
        {friends.map((friend) => (
          <li
            key={friend.id}
            className="flex items-center justify-between gap-2.5 min-w-0"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative shrink-0">
                <div
                  className={`w-8 h-8 rounded-[8px] flex items-center justify-center text-white text-xs font-display font-bold ${friend.avatarBg}`}
                >
                  {friend.initial}
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-online-dot border-2 border-surface" />
              </div>

              <div className="min-w-0">
                <div className="text-xs font-semibold text-foreground truncate">
                  {friend.username}
                </div>
                <div className="text-[11px] text-muted-foreground truncate">
                  {friend.activity}
                </div>
              </div>
            </div>

            <button
              type="button"
              className="shrink-0 bg-panel hover:bg-surface-hover border border-border transition-colors text-xs font-medium text-foreground px-2.5 py-1.5 rounded-[8px] cursor-pointer"
            >
              Позвать
            </button>
          </li>
        ))}
      </ul>

      <Link
        href="/players"
        className="mt-4 w-full inline-flex items-center justify-center bg-primary hover:opacity-90 transition-opacity text-primary-foreground text-sm font-semibold py-2.5 rounded-[10px]"
      >
        Найти друзей
      </Link>
    </aside>
  );
}
