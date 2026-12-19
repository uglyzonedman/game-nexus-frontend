import { BestDiscountsSection } from "@/features/discounts/components/BestDiscountsSection";
import { HomeHero } from "@/features/home/components/HomeHero";

export default function Home() {
  return (
    <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-6 py-6">
      <HomeHero />
      <BestDiscountsSection />
    </div>
  );
}
