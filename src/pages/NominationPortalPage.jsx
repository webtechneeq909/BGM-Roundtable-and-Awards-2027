import { Layout } from '../components/layout/Layout';
import { PortalHero } from '../components/portal/PortalHero';
import { AuthAndEntriesSection } from '../components/portal/AuthAndEntriesSection';
import { EntryFormSection } from '../components/portal/EntryFormSection';
import { SubmissionConfirmationSection } from '../components/portal/SubmissionConfirmationSection';

export function NominationPortalPage() {
  return (
    <Layout title="Nomination portal | BGM National Cattle and Dairy Awards 2027">
      <PortalHero />
      <AuthAndEntriesSection />
      <EntryFormSection />
      <SubmissionConfirmationSection />
    </Layout>
  );
}
