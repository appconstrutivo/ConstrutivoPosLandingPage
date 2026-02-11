import Header from '@/components/Header';
import HeroObra from '@/components/obra/HeroObra';
import ScreenshotsObra from '@/components/obra/ScreenshotsObra';
import BenefitsObra from '@/components/obra/BenefitsObra';
import FeaturesObra from '@/components/obra/FeaturesObra';
import PricingObra from '@/components/obra/PricingObra';
import FAQObra from '@/components/obra/FAQObra';
import FinalCTAObra from '@/components/obra/FinalCTAObra';
import Footer from '@/components/Footer';

export default function ObraPage() {
  return (
    <>
      <Header product="obra" />
      <main>
        <HeroObra />
        <ScreenshotsObra />
        <BenefitsObra />
        <FeaturesObra />
        <PricingObra />
        <FAQObra />
        <FinalCTAObra />
      </main>
      <Footer product="obra" />
    </>
  );
}
