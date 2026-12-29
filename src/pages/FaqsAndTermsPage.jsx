import { Layout } from '../components/layout/Layout';
import { FaqsHero } from '../components/faqs/FaqsHero';
import { FaqAccordionSection } from '../components/faqs/FaqAccordionSection';
import { TermsOfEntrySection } from '../components/faqs/TermsOfEntrySection';
import { BottomCtaBanner } from '../components/home/BottomCtaBanner';

export function FaqsAndTermsPage() {
  return (
    <Layout title="FAQs and terms | BGM National Cattle and Dairy Awards 2027">
      <FaqsHero />
      <section className="sec">
        <div
          className="wrap"
          style={{ display: 'flex', flexWrap: 'wrap', gap: '56px' }}
        >
          <FaqAccordionSection />
          <TermsOfEntrySection />
        </div>
      </section>
      <BottomCtaBanner />
    </Layout>
  );
}
