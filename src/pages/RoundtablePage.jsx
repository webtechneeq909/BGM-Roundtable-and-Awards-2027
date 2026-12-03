import { Layout } from '../components/layout/Layout';
import { RoundtableHero } from '../components/roundtable/RoundtableHero';
import { RoundtableOverviewSection } from '../components/roundtable/RoundtableOverviewSection';
import { RoundtableThemesSection } from '../components/roundtable/RoundtableThemesSection';
import { SpeakersSection } from '../components/roundtable/SpeakersSection';
import { ProgrammeSection } from '../components/roundtable/ProgrammeSection';
import { ObjectivesImpactSection } from '../components/roundtable/ObjectivesImpactSection';

export function RoundtablePage() {
  return (
    <Layout title="National Cattle and Dairy Roundtable 2027, Mumbai | BGM Foundation">
      <RoundtableHero />
      <RoundtableOverviewSection />
      <RoundtableThemesSection />
      <SpeakersSection />
      <ProgrammeSection />
      <ObjectivesImpactSection />
    </Layout>
  );
}
