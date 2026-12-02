import { Outlet } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import { useLanguage } from "../../contexts/LanguageContext";
import { whatsappLink } from "../../lib/site";

/** Floating "Chat with us" button: opens the SERVO WhatsApp chat. */
function WhatsAppButton() {
  const { langValue: t } = useLanguage();
  return (
    <a
      href={whatsappLink(t.waGreeting)}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-5 end-5 z-40 flex items-center gap-2 rounded-full bg-whatsapp px-4 py-3 font-semibold text-white shadow-[0_12px_32px_-8px_rgb(var(--whatsapp)/0.7)] transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      aria-label={t.footerChat}
    >
      <MessageCircle size={22} aria-hidden="true" />
      <span className="hidden text-sm sm:inline">{t.footerChat}</span>
    </a>
  );
}

export default function LayOut() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[200] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white">
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="min-h-[80vh]">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
