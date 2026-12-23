import Hero from "@/components/Hero";
import EventBanner from "@/components/EventBanner";
import ChristmasCard from "@/components/ChristmasCard";
import About from "@/components/About";
import CardPull from "@/components/CardPull";
import HowItWorks from "@/components/HowItWorks";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import Events from "@/components/Events";
import WhatsAppQR from "@/components/WhatsAppQR";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main style={{ position: "relative", zIndex: 1, background: "rgba(0,0,0,0.25)", backdropFilter: "blur(4px)", WebkitBackdropFilter: "blur(4px)" }}>
      <EventBanner />
      <Hero />
      <ChristmasCard />
      <About />
      <CardPull />
      <HowItWorks />
      <Services />
      <Testimonials />
      <Events />
      <WhatsAppQR />
      <Footer />
    </main>
  );
}
