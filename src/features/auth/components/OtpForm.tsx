'use client';

import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState, useTransition } from 'react';
import { ApiError, http } from '@/shared/api/http';

const CODE_LENGTH = 6;
const RESEND_SECONDS = 42;

function formatTimer(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export const OtpForm = () => {
  const [digits, setDigits] = useState<string[]>(() =>
    Array.from({ length: CODE_LENGTH }, () => ''),
  );
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const params = useSearchParams();
  const { push } = useRouter();

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handleChange = (index: number, rawValue: string) => {
    const cleaned = rawValue.replace(/\D/g, '');
    if (!cleaned) {
      setDigits((prev) => {
        const next = [...prev];
        next[index] = '';
        return next;
      });
      return;
    }

    const char = cleaned.slice(-1);
    setDigits((prev) => {
      const next = [...prev];
      next[index] = char;
      return next;
    });

    if (index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === 'ArrowRight' && index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, CODE_LENGTH);
    if (!pasted) return;
    event.preventDefault();

    const next = Array.from({ length: CODE_LENGTH }, (_, i) => pasted[i] ?? '');
    setDigits(next);

    const focusIndex = Math.min(pasted.length, CODE_LENGTH - 1);
    inputRefs.current[focusIndex]?.focus();
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    startTransition(async () => {
      try {
        await http.post('/api/auth/verify', {
          email: params.get('email'),
          code: digits.join(''),
        });
        push('/');
      } catch (error) {
        setError(error instanceof ApiError ? error.message : 'Что-то пошло не так');
      }
    });
  };

  const isComplete = digits.every((d) => d.length === 1);

  return (
    <div className="w-full max-w-[480px] rounded-[24px] border border-border bg-surface p-8 sm:p-10">
      <Link
        href="/login"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Изменить почту</span>
      </Link>

      <div className="mt-5">
        <h1 className="font-display text-[28px] font-bold leading-tight tracking-[-0.03em] text-foreground">
          Введите код
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Отправили код на почту{' '}
          <span className="font-semibold text-foreground">{params.get('email')}</span>
        </p>
      </div>

      <form
        onSubmit={(e) => {
          handleSubmit(e);
        }}
        className="mt-7 space-y-6"
      >
        <div className="grid grid-cols-6 gap-2.5 sm:gap-3">
          {digits.map((digit, index) => (
            <input
              // biome-ignore lint/suspicious/noArrayIndexKey: fixed-length OTP slots
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              autoComplete={index === 0 ? 'one-time-code' : 'off'}
              maxLength={1}
              value={digit}
              aria-label={`Цифра ${index + 1} из ${CODE_LENGTH}`}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              className="aspect-square w-full rounded-[12px] border border-border bg-panel text-center text-xl font-bold text-foreground outline-none transition-colors focus:border-primary"
            />
          ))}
        </div>

        <button
          type="submit"
          disabled={!isComplete || isPending}
          className="inline-flex h-12 w-full items-center justify-center rounded-[12px] bg-primary text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          Подтвердить
        </button>
        {error && (
          <p role="alert" className="text-sm text-red-500">
            {error}
          </p>
        )}
      </form>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm">
        {secondsLeft > 0 ? (
          <span className="text-muted-foreground">
            Отправить снова через {formatTimer(secondsLeft)}
          </span>
        ) : (
          <button
            type="button"
            onClick={() => setSecondsLeft(RESEND_SECONDS)}
            className="font-semibold text-primary hover:underline cursor-pointer"
          >
            Отправить снова
          </button>
        )}
      </div>
    </div>
  );
};
