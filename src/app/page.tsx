import Navbar from "@/components/layout/Navbar";
import Advantages from "@/components/sections/Advantages";
import AffiliateChildPanel from "@/components/sections/AffiliateChildPanel ";
import BlogSection from "@/components/sections/BlogSection";
import Countries from "@/components/sections/CountryCard";
import FAQSection from "@/components/sections/FAQSection";
import Footer from "@/components/sections/Footer";
import HeroMain from "@/components/sections/HeroMain";
import HeroStats from "@/components/sections/HeroStats";
import HowItWorks from "@/components/sections/HowItWorks";
import KeyFeatures from "@/components/sections/KeyFeatures";
import PanelServices from "@/components/sections/PanelServices";
import PaymentGateways from "@/components/sections/PaymentGateway";
import PaymentMethods from "@/components/sections/Payments";
import StoryBehind from "@/components/sections/StoryBehind";
import Testimonials from "@/components/sections/Testimonials";
import WhoCanBenefit from "@/components/sections/WhoCanBenefit ";
import WhyChooseUs from "@/components/sections/WhyChooseUs";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroMain />
      <HeroStats />
      <PanelServices />
      <HowItWorks />
      {/* <PaymentMethods />
      <KeyFeatures />
      <StoryBehind/>
      <Advantages/>
      <WhoCanBenefit/>
      <AffiliateChildPanel />
      <WhyChooseUs />
      <KeyFeatures />
      <Testimonials />
      <Countries />
      <FAQSection />
      <BlogSection />
      <PaymentGateways />
      <Footer /> */}
    </main>
  );
}
