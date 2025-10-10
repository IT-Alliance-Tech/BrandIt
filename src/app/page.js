import GlassBottleSection from "../components/glassBottle";
import AboutUs from "../components/aboutUs";
import HeroSection from "../components/heroSection";
import Image from "next/image";
import BrandCatering from "../components/brandCatering";
import ClientSection from "../components/clientSection";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Natural from "../components/natural";
import Customized from "../components/customized";
import JarSection from "@/components/jarSection";
export default function Home() {
  return (
    <div>
       <Navbar />
      <HeroSection />
      <AboutUs />
      <Natural />
      <GlassBottleSection />
      <BrandCatering />
      <ClientSection />
      <Customized />
      <JarSection />

      <Footer />
      
   



   




    </div>
  );
}
