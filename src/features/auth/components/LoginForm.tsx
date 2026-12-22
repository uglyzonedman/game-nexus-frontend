"use client";

import Link from "next/link";
import { useState } from "react";
import { http } from "@/shared/api/http";
import { Input } from "@/shared/ui/Input";

function SteamIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="15.5" cy="8.5" r="3" />
      <circle cx="6.5" cy="17.5" r="2.25" />
      <path d="M13 10.5 8 15.5" />
    </svg>
  );
}

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M8.5 7.2A14 14 0 0 1 12 6.5a14 14 0 0 1 3.5.7l1.2 1.8c1 2.2 1.3 4.8.8 7.5a10 10 0 0 1-3.3 1.4l-.8-1.4a8 8 0 0 1-2.8 0l-.8 1.4a10 10 0 0 1-3.3-1.4c-.5-2.7-.2-5.3.8-7.5l1.2-1.8Z" />
      <circle cx="9.75" cy="12.5" r="0.75" fill="currentColor" stroke="none" />
      <circle cx="14.25" cy="12.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

export const LoginForm = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await http.post("/api/auth/login", { email });
      console.log("Форма успешно отправлена");
    } catch (error) {
      console.error("Ошибка при отправке формы:", error);
    }
  };

  return (
    <div className="w-full max-w-[400px]">
      <div className="mb-7">
        <h1 className="font-display text-[28px] font-bold leading-tight tracking-[-0.03em] text-foreground">
          Вход в GameNexus
        </h1>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          className="inline-flex h-12 items-center justify-center gap-2.5 rounded-[12px] border border-white/10 bg-[#141923] px-4 text-sm font-semibold text-white transition-opacity hover:opacity-90 cursor-pointer"
        >
          <SteamIcon className="h-5 w-5 shrink-0" />
          <span>Steam</span>
        </button>

        <button
          type="button"
          className="inline-flex h-12 items-center justify-center gap-2.5 rounded-[12px] bg-[#5865f2] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#4752c4] cursor-pointer"
        >
          <DiscordIcon className="h-5 w-5 shrink-0" />
          <span>Discord</span>
        </button>
      </div>

      <div className="my-6 flex items-center gap-4">
        <span className="h-px flex-1 bg-border" />
        <span className="text-xs font-medium text-muted-foreground">или</span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <form
        onSubmit={(e) => {
          handleSubmit(e);
        }}
        className="space-y-5"
      >
        <Input
          id="login-email"
          label="Электронная почта"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          type="submit"
          className="inline-flex h-12 w-full items-center justify-center rounded-[12px] bg-primary text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 cursor-pointer"
        >
          Войти
        </button>
      </form>
    </div>
  );
};
