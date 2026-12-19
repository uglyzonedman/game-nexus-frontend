"use client";

import { Heart, Star } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const intro = [
  {
    id: 1,
    name: "Clair Obscur: Expedition 33",
    genre: "RPG",
    description:
      "Пошаговая RPG с реакциями в реальном времени в мире, вдохновлённом Belle Époque",
    ball: 9.4,
    metacritic: 91,
    online: 412000,
    price: 2999,
    priceWithSale: 2249,
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1903340/header.jpg",
  },
  {
    id: 2,
    name: "ELDEN RING",
    genre: "Action RPG",
    description:
      "Мрачная фэнтезийная action-RPG с открытым миром от FromSoftware и Джорджа Мартина",
    ball: 9.6,
    metacritic: 96,
    online: 185000,
    price: 3599,
    priceWithSale: 2519,
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg",
  },
  {
    id: 3,
    name: "Baldur's Gate 3",
    genre: "RPG",
    description:
      "Масштабная партийная RPG по правилам D&D с глубокой нелинейностью и кооперативом",
    ball: 9.7,
    metacritic: 96,
    online: 142000,
    price: 1999,
    priceWithSale: 1599,
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/header.jpg",
  },
  {
    id: 4,
    name: "Cyberpunk 2077",
    genre: "RPG",
    description:
      "Приключенческая ролевая игра в мегаполисе Найт-Сити, охваченном властью и киберимплантами",
    ball: 9.1,
    metacritic: 86,
    online: 98000,
    price: 2499,
    priceWithSale: 1249,
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/header.jpg",
  },
  {
    id: 5,
    name: "Black Myth: Wukong",
    genre: "Action RPG",
    description:
      "Ролевой боевик по мотивам китайской мифологии и классического романа «Путешествие на Запад»",
    ball: 9.2,
    metacritic: 81,
    online: 215000,
    price: 3599,
    priceWithSale: 2879,
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2358720/header.jpg",
  },
];

function formatOnline(online: number) {
  if (online >= 1000) {
    return `${(online / 1000).toFixed(1).replace(/\.0$/, "")}K`;
  }
  return String(online);
}

export function HomePage() {
  const [slideIndex, setSlideIndex] = useState(0);
  const current = intro[slideIndex];
  const discount = Math.round(
    ((current.price - current.priceWithSale) / current.price) * 100,
  );

  return (
    <div className="max-w-[1440px] mx-auto w-full  py-6">
      <div className="flex flex-col xl:flex-row items-stretch gap-6">
        <div className="flex-1 bg-[#0F1733] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          <div className="p-7 lg:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <span className="bg-[#5B85FF] px-3 py-1 rounded-full text-white text-xs font-semibold">
                  Игра недели
                </span>
                <span className="bg-[#18224A]  px-3 py-1 rounded-full text-[#8C9AC2] text-xs font-medium">
                  {current.genre}
                </span>
              </div>

              <h1 className="text-[#EEF2FF] text-4xl lg:text-[44px] font-extrabold leading-[1.08] tracking-tight">
                {current.name}
              </h1>

              <p className="text-[#8C9AC2] text-base mt-4 leading-relaxed max-w-[440px]">
                {current.description}
              </p>

              <div className="flex items-center flex-wrap gap-4 mt-5 text-sm">
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-[#F5A524] fill-[#F5A524]" />
                  <span className="text-[#EEF2FF] font-bold">
                    {current.ball}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="bg-[#1E9E57] text-white text-xs font-bold px-2 py-0.5 rounded-md">
                    {current.metacritic}
                  </span>
                  <span className="text-[#8C9AC2]">Metacritic</span>
                </div>

                <span className="text-[#8C9AC2]">
                  {formatOnline(current.online)} онлайн
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-7">
              <button
                type="button"
                className="bg-[#5379E8] hover:bg-[#5379E8] transition-colors text-white text-sm font-semibold px-5 py-3 rounded-xl cursor-pointer"
              >
                Открыть страницу
              </button>

              <button
                type="button"
                aria-label="Добавить в избранное"
                className="bg-[#18224A] hover:bg-[#18224A] transition-colors p-3 rounded-xl cursor-pointer"
              >
                <Heart className="w-5 h-5 text-[#EEF2FF]" />
              </button>

              <div className="bg-[#18224A]  rounded-xl px-3.5 py-2 flex items-center gap-3">
                <span className="bg-[#1E9E57] text-white text-xs font-bold px-2.5 py-1 rounded-lg">
                  -{discount}%
                </span>
                <div className="flex flex-col leading-tight">
                  <span className="text-xs text-[#8C9AC2] line-through">
                    {current.price.toLocaleString("ru-RU")} ₽
                  </span>
                  <span className="text-sm text-[#EEF2FF] font-bold">
                    {current.priceWithSale.toLocaleString("ru-RU")} ₽
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 lg:p-5">
            <div className="relative w-full h-full min-h-[260px] rounded-xl overflow-hidden bg-[#121110]">
              <Image
                src={current.image}
                alt={current.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </div>

        <div className="xl:w-[320px] shrink-0">right</div>
      </div>
    </div>
  );
}
