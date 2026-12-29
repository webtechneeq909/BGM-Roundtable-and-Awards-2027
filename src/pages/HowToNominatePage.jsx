import { Layout } from '../components/layout/Layout';
import { NominateHero } from '../components/nominate/NominateHero';
import { PortalOptionsSection } from '../components/nominate/PortalOptionsSection';
import { StepsAndChecklistSection } from '../components/nominate/StepsAndChecklistSection';
import { EntryTipsSection } from '../components/nominate/EntryTipsSection';

export function HowToNominatePage() {
  return (
    <Layout title="How to nominate | BGM National Cattle and Dairy Awards 2027">
      <NominateHero />
      <PortalOptionsSection />
      <StepsAndChecklistSection />
      <EntryTipsSection />
    </Layout>
  );
}
