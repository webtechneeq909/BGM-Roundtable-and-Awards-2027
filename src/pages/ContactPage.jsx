import { Layout } from '../components/layout/Layout';
import { ContactHero } from '../components/contact/ContactHero';
import { DepartmentContactsGrid } from '../components/contact/DepartmentContactsGrid';
import { ContactFormAndDetails } from '../components/contact/ContactFormAndDetails';

export function ContactPage() {
  return (
    <Layout title="Contact | BGM National Cattle and Dairy Roundtable and Awards 2027">
      <ContactHero />
      <section className="sec">
        <div
          className="wrap"
          style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}
        >
          <DepartmentContactsGrid />
          <ContactFormAndDetails />
        </div>
      </section>
    </Layout>
  );
}
