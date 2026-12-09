import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LocationSection } from "@/components/LocationSection";
import { Navbar } from "@/components/Navbar";
import { OrderFlow } from "@/components/OrderFlow";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import { WhyUs } from "@/components/WhyUs";

export default function HomePage() {
  return (
    <>
      <a
        href="#layanan"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#F5A623] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#111214]"
      >
        Langsung ke layanan
      </a>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <OrderFlow />
        <Testimonials />
        <LocationSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
