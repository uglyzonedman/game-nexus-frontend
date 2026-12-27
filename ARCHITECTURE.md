# Архитектура проекта GameNexus

В проекте используется **Feature-based архитектура (облегчённый FSD под Next.js App Router)**.
Она даёт чёткое разделение ответственности и изоляцию по доменам без лишнего бойлерплейта классического FSD.

---

## Структура `src/`

```text
src/
├── app/                      # Только роутинг Next.js App Router
│   ├── (root)/               # Публичная часть сайта (каталог, скидки, новости, тир-листы)
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── (admin)/              # Админка
│   │   ├── layout.tsx
│   │   └── admin/page.tsx
│   ├── globals.css           # Токены тем (:root / .dark) и @theme inline
│   └── layout.tsx            # Корневой layout, шрифты (Onest, Unbounded)
│
├── widgets/                  # Крупные составные блоки интерфейса
│   └── header/
│       └── Header.tsx
│
├── features/                 # Доменные (бизнес) фичи: auth, games, discounts, market, news…
│   └── games/                # Игры: каталог, карточка, секция «Тренды и популярное»
│       ├── api/              # Запросы к API (games.ts)
│       ├── hooks/            # useGames, useGenres, usePlatforms, useGame, useCatalogFilters
│       ├── model/            # Типы, константы, моки
│       └── components/
│           ├── GameCard.tsx
│           ├── catalog/      # Части экрана каталога (CatalogView, фильтры, тулбар)
│           └── game/         # Части страницы игры (GameView, баннер, рейтинги, цены)
│
└── shared/                   # Переиспользуемый код без привязки к бизнес-домену
    ├── api/                  # Базовый HTTP/fetch-клиент и общие хелперы запросов
    ├── lib/                  # Утилиты, форматтеры, генераторы (cn, game-covers)
    │   └── game-covers.ts
    ├── types/                # Общие TypeScript-типы
    └── ui/                   # Базовые UI-компоненты (Button, Badge, GameCover и т.д.)
        └── GameCover.tsx
```

---

## Правило зависимостей (строго сверху вниз)

```text
app  ──▶  widgets  ──▶  features  ──▶  shared
```

1. **`app/`** — тонкие страницы и layouts. Получают данные (в Server Components) и собирают экран из `widgets` и `features`. Бизнес-логику и сложную вёрстку сюда не пишем.
2. **`widgets/`** — самостоятельные крупные блоки (шапка, футер, сайдбар, сложные секции), которые могут объединять несколько `features` и `shared`.
3. **`features/`** — изолированные модули под конкретную предметную область (`games`, `discounts`, `news`, `tier-lists`, `profile`).
   - Внутри фичи могут быть: `components/`, `hooks/`, `api/`, `model/` (Zustand-стор, типы).
   - **Фичи не импортируют друг друга напрямую.** Если нужно связать две фичи — связываем их на уровне `widgets/` или `app/`.
4. **`shared/`** — фундамент проекта. Ничего не знает о `features/`, `widgets/` и `app/`.

---

## Правила для Next.js App Router

- **Без лишних barrel-файлов (`index.ts`)** в папках с компонентами: импортируйте файлы напрямую (`@/shared/ui/GameCover`, `@/widgets/header/Header`), чтобы не ломать tree-shaking и границы Server/Client Components.
- **`"use client"` только там, где реально нужен браузер** (стейт, обработчики событий, хуки `usePathname`, `useState`). Страницы в `app/` по умолчанию остаются Server Components.
- **Стили и цвета:** все цвета берутся только из токенов `globals.css` (`bg-surface`, `text-foreground`, `border-border`, `bg-primary` и т.д.). Захардкоженные hex-цвета допускаются только в `globals.css` и в палитрах обложек `shared/lib/game-covers.ts`.

---

## Куда класть новый код?

| Что создаёшь | Куда класть | Пример |
| --- | --- | --- |
| Новая страница / маршрут | `src/app/(root)/...` | `src/app/(root)/discounts/page.tsx` |
| Крупный сквозной блок | `src/widgets/<name>/` | `src/widgets/footer/Footer.tsx` |
| Экран или логика конкретной фичи | `src/features/<domain>/` | `src/features/games/components/GameCard.tsx` |
| Стор Zustand для фичи | `src/features/<domain>/model/` | `src/features/games/model/filters.store.ts` |
| Запросы к API для фичи | `src/features/<domain>/api/` | `src/features/games/api/getGames.ts` |
| Переиспользуемая кнопка, модалка, инпут | `src/shared/ui/` | `src/shared/ui/Button.tsx` |
| Утилита / форматтер | `src/shared/lib/` | `src/shared/lib/formatPrice.ts` |
