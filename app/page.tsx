import BackgroundAnimation from "@/components/BackgroundAnimation";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import PopularVouchers from "@/components/sections/PopularVouchers";
import AvailableCountries from "@/components/sections/AvailableCountries";
import InstantDelivery from "@/components/sections/InstantDelivery";
import EmailDelivery from "@/components/sections/EmailDelivery";
import HowItWorks from "@/components/sections/HowItWorks";
import BigCTA from "@/components/sections/BigCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <BackgroundAnimation />

      <main className="relative z-10">
        <Navbar />
        <Hero />
        <PopularVouchers />
        <AvailableCountries />
        <InstantDelivery />
        <EmailDelivery />
        <HowItWorks />
        <BigCTA />
        <Footer />
      </main>
    </>
  );
}
