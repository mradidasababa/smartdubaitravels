import Contact from "@/components/Contact";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Visa from "@/components/Visa";
import Hajj from "@/components/Hajj";
import Tours from "@/components/Tours";
import WhyChoose from "@/components/WhyChoose";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import MouseFollower from "@/components/MouseFollower";

export default function Home() {
  return (
    <>
      <MouseFollower />
      <Header />
      <Hero />
      <About />
      <Services />
      <Visa />
      <Hajj />
      <Tours />
      <WhyChoose />
      <CTA />
      <Contact />
<Footer />
      <FloatingWhatsApp />
    </>
  );
}