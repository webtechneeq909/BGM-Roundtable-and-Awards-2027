import { Layout } from '../components/layout/Layout';
import { SponsorsHero } from '../components/sponsors/SponsorsHero';
import { WhoCanPartnerSection } from '../components/sponsors/WhoCanPartnerSection';
import { SponsorshipTiersSection } from '../components/sponsors/SponsorshipTiersSection';
import { InvitationAndPartnerForms } from '../components/sponsors/InvitationAndPartnerForms';

export function SponsorsAndPartnersPage() {
  return (
    <Layout title="Partner or request an invitation | BGM Roundtable 2027">
      <SponsorsHero />
      <WhoCanPartnerSection />
      <SponsorshipTiersSection />
      <InvitationAndPartnerForms />
    </Layout>
  );
}
