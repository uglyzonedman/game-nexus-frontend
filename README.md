This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Запуск в Docker по HTTPS

```bash
docker compose up --build
```

Фронт откроется на https://localhost:3000. Для HTTP: `HTTPS=false` в `compose.yaml`.

### Локальный домен gamenexus.test

Один раз добавь строку в hosts (нужны права администратора):

```
127.0.0.1 gamenexus.test
```

- Windows: `C:\Windows\System32\drivers\etc\hosts` (Блокнот от имени администратора)
- macOS / Linux: `sudo nano /etc/hosts`

Запуск без Docker на домене (порт 443, сертификат из `certificates/`, см. mkcert ниже):

```bash
npm run dev:domain
```

Откроется https://gamenexus.test. На macOS и Windows порт 443 доступен без прав администратора, на Linux нужен `sudo`. Если 443 занят — `npm run dev:https` и https://gamenexus.test:3000.

Чтобы браузер доверял сертификату (без предупреждения), один раз выпусти его на хосте через [mkcert](https://github.com/FiloSottile/mkcert):

```bash
winget install FiloSottile.mkcert   # или choco install mkcert / brew install mkcert
mkcert -install
mkdir certificates
mkcert -key-file certificates/localhost-key.pem -cert-file certificates/localhost.pem gamenexus.test "*.gamenexus.test" localhost 127.0.0.1 ::1
```

Если сертификат уже выпускался только на `localhost`, перевыпусти его этой командой — иначе браузер не будет доверять домену.

Если папки `certificates/` нет, Next.js сам выпустит самоподписанный сертификат внутри контейнера: HTTPS будет работать, но браузер покажет предупреждение. Такой сертификат тоже ляжет в `certificates/`: чтобы перейти на доверенный, удали папку и выполни команды выше.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
