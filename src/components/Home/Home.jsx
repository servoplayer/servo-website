import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Hero from "../site/Hero";
import { AiSection, FeaturesSection, HowSection, PlatformsSection, ShowcaseSection, WhySection } from "../site/ProductSections";
import { DashboardShowcase, FaqSection, PricingSection, VisionSection } from "../site/BusinessSections";
import Reseller from "../Reseller/Reseller.jsx";
import Contact from "../Contact/Contact";

export default function Home() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Links from the TV (QR code) carry the device credentials: sign in.
    const query = new URLSearchParams(location.search);
    const mac = query.get("macAddress");
    const key = query.get("deviceKey");
    if (mac && key) {
      navigate(`/login?macAddress=${encodeURIComponent(mac)}&deviceKey=${encodeURIComponent(key)}`, { replace: true });
    }
  }, [location.search, navigate]);

  // Deep links such as /#reseller: scroll once the sections exist (the
  // pricing and FAQ sections load their data, so try a few times).
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) {
      window.scrollTo(0, 0);
      return;
    }
    let tries = 0;
    let timer;
    const go = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ block: "start" });
      else if (tries++ < 20) timer = setTimeout(go, 100);
    };
    timer = setTimeout(go, 0);
    return () => clearTimeout(timer);
  }, [location.hash]);

  return (
    <>
      <Hero />
      <WhySection />
      <AiSection />
      <ShowcaseSection />
      <FeaturesSection />
      <HowSection />
      <PlatformsSection />
      <DashboardShowcase />
      <Reseller />
      <PricingSection />
      <VisionSection />
      <FaqSection />
      <Contact />
    </>
  );
}
