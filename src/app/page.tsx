import Navbar from "@/components/layout/Navbar";
import HeroMain from "@/components/sections/HeroMain";
import HeroStats from "@/components/sections/HeroStats";
import HowItWorks from "@/components/sections/HowItWorks";
import PanelServices from "@/components/sections/PanelServices";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroMain />
      <HeroStats />
      <PanelServices />
      <HowItWorks />
    </main>
  );
}
