'use client';

import { useSearchParams } from 'next/navigation';

// Коды, с которыми API возвращает на /login после неудачного входа через Discord
const DISCORD_ERRORS = new Map([
  ['discord', 'Не удалось войти через Discord. Попробуйте ещё раз'],
  ['discord_email', 'Подтвердите почту в Discord и попробуйте снова'],
]);

export const DiscordError = () => {
  const message = DISCORD_ERRORS.get(useSearchParams().get('error') ?? '');
  if (!message) return null;
  return (
    <p role="alert" className="mt-3 text-sm text-red-500">
      {message}
    </p>
  );
};
