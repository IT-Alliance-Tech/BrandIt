import GlassBottleSection from "@/components/glassBottle";
import AboutUs from "../components/aboutUs";
import HeroSection from "../components/heroSection";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <AboutUs />
      <GlassBottleSection />
      

    </div>
  );
}
