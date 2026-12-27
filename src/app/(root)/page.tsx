import { BestDiscountsSection } from '@/features/discounts/components/BestDiscountsSection';
import { TrandsAndPopularSection } from '@/features/games/components/TrandsAndPopularSection';
import { HomeHero } from '@/features/home/components/HomeHero';
import { TopMarketDealsSection } from '@/features/market/components/TopMarketDealsSection';
import { LastNewsSection } from '@/features/news/components/LastNewsSection';
import { FindTeammatesSection } from '@/features/teammates/components/FindTeammatesSection';

const Home = () => {
  return (
    <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-6 py-6">
      <HomeHero />
      <BestDiscountsSection />

      <TopMarketDealsSection />
      <TrandsAndPopularSection />
      <FindTeammatesSection />
      <LastNewsSection />
    </div>
  );
};

export default Home;
