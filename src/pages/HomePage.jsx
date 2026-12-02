import { Layout } from '../components/layout/Layout';
import { HeroSection } from '../components/home/HeroSection';
import { CountdownBanner } from '../components/home/CountdownBanner';
import { StatsStrip } from '../components/home/StatsStrip';
import { AboutSection } from '../components/home/AboutSection';
import { AtAGlanceSection } from '../components/home/AtAGlanceSection';
import { CategoriesSection } from '../components/home/CategoriesSection';
import { PeopleSection } from '../components/home/PeopleSection';
import { WhyNominateSection } from '../components/home/WhyNominateSection';
import { HowItWorksSection } from '../components/home/HowItWorksSection';
import { KeyDatesSection } from '../components/home/KeyDatesSection';
import { RoundtableBanner } from '../components/home/RoundtableBanner';
import { PartnersSection } from '../components/home/PartnersSection';
import { FaqPreviewSection } from '../components/home/FaqPreviewSection';
import { BottomCtaBanner } from '../components/home/BottomCtaBanner';

export function HomePage() {
  return (
    <Layout title="BGM National Cattle and Dairy Roundtable and Awards 2027 | Nominations open">
      <HeroSection />
      <CountdownBanner />
      <StatsStrip />
      <AboutSection />
      <AtAGlanceSection />
      <CategoriesSection />
      <PeopleSection />
      <WhyNominateSection />
      <HowItWorksSection />
      <KeyDatesSection />
      {/* <RoundtableBanner /> */}
      {/* <PartnersSection /> */}
      {/* <FaqPreviewSection /> */}
      {/* <BottomCtaBanner /> */}
      <HowItWorksSection />
      <HowItWorksSection />
      <HowItWorksSection />
      <HowItWorksSection />
      <HowItWorksSection />
      <HowItWorksSection />
    </Layout>
  );
}
