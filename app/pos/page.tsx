import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Problems from '@/components/Problems';
import Solution from '@/components/Solution';
import Features from '@/components/Features';
import VideoDemo from '@/components/VideoDemo';
import Benefits from '@/components/Benefits';
import DetailedFeatures from '@/components/DetailedFeatures';
import Testimonials from '@/components/Testimonials';
import Comparison from '@/components/Comparison';
import Pricing from '@/components/Pricing';
import FAQ from '@/components/FAQ';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

export default function PosPage() {
  return (
    <>
      <Header product="pos" />
      <main>
        <Hero />
        <Problems />
        <Solution />
        <Features />
        <VideoDemo />
        <Benefits />
        <DetailedFeatures />
        <Testimonials />
        <Comparison />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer product="pos" />
    </>
  );
}
