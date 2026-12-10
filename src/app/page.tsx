import Navbar from "@/components/layout/Navbar";
import Countries from "@/components/sections/CountryCard";
import FAQSection from "@/components/sections/FAQSection";
import HeroMain from "@/components/sections/HeroMain";
import HeroStats from "@/components/sections/HeroStats";
import HowItWorks from "@/components/sections/HowItWorks";
import KeyFeatures from "@/components/sections/KeyFeatures";
import PanelServices from "@/components/sections/PanelServices";
import PaymentMethods from "@/components/sections/Payments";
import Testimonials from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroMain />
      <HeroStats />
      <PanelServices />
      <HowItWorks />
      <PaymentMethods />
      <KeyFeatures />
      <Testimonials />
      <Countries />
      <FAQSection/>
    </main>
  );
}
