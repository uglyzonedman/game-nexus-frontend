'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState, useTransition } from 'react';
import { API_URL, ApiError, http } from '@/shared/api/http';
import { Input } from '@/shared/ui/Input';

function getErrorMessage(error: unknown): string {
  if (!(error instanceof ApiError)) return 'Что-то пошло не так';
  if (error.status === 429) {
    return 'Код уже отправлен. Проверьте почту или попробуйте снова через минуту';
  }
  return error.message;
}

// Коды, с которыми API возвращает на /login после неудачного входа через Discord
const DISCORD_ERRORS = new Map([
  ['discord', 'Не удалось войти через Discord. Попробуйте ещё раз'],
  ['discord_email', 'Подтвердите почту в Discord и попробуйте снова'],
]);

function DiscordError() {
  const message = DISCORD_ERRORS.get(useSearchParams().get('error') ?? '');
  if (!message) return null;
  return (
    <p role="alert" className="mt-3 text-sm text-red-500">
      {message}
    </p>
  );
}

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
  const [email, setEmail] = useState('');
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const { push } = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      try {
        await http.post('/api/auth/login', { email });
        push('/otp?email=' + encodeURIComponent(email));
      } catch (error) {
        setError(getErrorMessage(error));
      }
    });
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

        {/* Обычный переход, а не fetch: дальше браузер уходит на страницу Discord */}
        <a
          href={`${API_URL}/api/auth/oauth2/discord`}
          className="inline-flex h-12 items-center justify-center gap-2.5 rounded-[12px] bg-[#5865f2] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#4752c4]"
        >
          <DiscordIcon className="h-5 w-5 shrink-0" />
          <span>Discord</span>
        </a>
      </div>
      <Suspense fallback={null}>
        <DiscordError />
      </Suspense>

      <div className="my-6 flex items-center gap-4">
        <span className="h-px flex-1 bg-border" />
        <span className="text-xs font-medium text-muted-foreground">или</span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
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
          disabled={isPending}
          aria-busy={isPending}
          className="relative inline-flex h-12 w-full items-center justify-center rounded-[12px] bg-primary text-sm font-semibold text-primary-foreground transition-opacity enabled:cursor-pointer enabled:hover:opacity-90 disabled:cursor-default"
        >
          {/* delay-150: на быстрых ответах спиннер не успевает мигнуть */}
          <span className={`transition-opacity ${isPending ? 'opacity-0 delay-150' : ''}`}>
            Войти
          </span>
          <span
            aria-hidden="true"
            className={`absolute inset-0 flex items-center justify-center transition-opacity ${isPending ? 'opacity-100 delay-150' : 'opacity-0'}`}
          >
            <span className="size-5 animate-spin rounded-full border-2 border-current/30 border-t-current" />
          </span>
        </button>
        {error && (
          <p role="alert" className="text-sm text-red-500">
            {error}
          </p>
        )}
      </form>
    </div>
  );
};
