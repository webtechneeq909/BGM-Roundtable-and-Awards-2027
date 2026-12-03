import { Layout } from '../components/layout/Layout';
import { JuryHero } from '../components/jury/JuryHero';
import { JudgingCriteriaSection } from '../components/jury/JudgingCriteriaSection';
import { SelectionProcessSection } from '../components/jury/SelectionProcessSection';
import { MeetTheJurySection } from '../components/jury/MeetTheJurySection';
import { BottomCtaBanner } from '../components/home/BottomCtaBanner';

export function JuryAndJudgingPage() {
  return (
    <Layout title="Jury and judging criteria | BGM National Cattle and Dairy Awards 2027">
      <JuryHero />
      <JudgingCriteriaSection />
      <SelectionProcessSection />
      <MeetTheJurySection />
      <BottomCtaBanner />
    </Layout>
  );
}
