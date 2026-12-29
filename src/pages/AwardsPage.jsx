import { Layout } from '../components/layout/Layout';
import { AwardsHero } from '../components/awards/AwardsHero';
import { AwardsOverviewSection } from '../components/awards/AwardsOverviewSection';
import { AwardCategoriesList } from '../components/awards/AwardCategoriesList';
import { SpecialAwardsSection } from '../components/awards/SpecialAwardsSection';
import { WhoCanApplySection } from '../components/awards/WhoCanApplySection';
import { BottomCtaBanner } from '../components/home/BottomCtaBanner';

export function AwardsPage() {
  return (
    <Layout title="Award categories | BGM National Cattle and Dairy Awards 2027">
      <AwardsHero />
      <AwardsOverviewSection />
      <AwardCategoriesList />
      <SpecialAwardsSection />
      <WhoCanApplySection />
      <BottomCtaBanner />
    </Layout>
  );
}
