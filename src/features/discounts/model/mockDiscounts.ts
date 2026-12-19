import type { DiscountGame } from "@/features/discounts/model/types";

export const bestDiscounts: DiscountGame[] = [
  {
    id: 101,
    name: "The Witcher 3: Wild Hunt",
    until: "до 20 дек.",
    price: 1199,
    priceWithSale: 239,
    discount: 80,
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/header.jpg",
  },
  {
    id: 102,
    name: "Disco Elysium",
    until: "до 23 дек.",
    price: 1199,
    priceWithSale: 299,
    discount: 75,
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/632470/header.jpg",
  },
  {
    id: 103,
    name: "Celeste",
    until: "до 24 дек.",
    price: 549,
    priceWithSale: 139,
    discount: 75,
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/504230/header.jpg",
  },
  {
    id: 104,
    name: "Slay the Spire",
    until: "до 21 дек.",
    price: 499,
    priceWithSale: 149,
    discount: 70,
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/646570/header.jpg",
  },
];
