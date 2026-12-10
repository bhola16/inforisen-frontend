import Navbar from "@/components/layout/Navbar";
import HeroMain from "@/components/sections/HeroMain";
import HeroStats from "@/components/sections/HeroStats";
import PanelServices from "@/components/sections/PanelServices";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroMain />
      <HeroStats />
      <PanelServices/>
    </main>
  );
}
