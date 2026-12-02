import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Mail, MessageCircle } from "lucide-react";
import { TelegramIcon } from "../site/icons";
import { useLanguage } from "../../contexts/LanguageContext";
import { useSectionLink } from "../Navbar/Navbar";
import { CONTACT, getJson, whatsappLink } from "../../lib/site";
import logo from "../../assets/Image/servo-mark.png";

// Optional legal pages edited in the admin dashboard: linked only once published.
const OPTIONAL_PAGES = [
  { page: "Cookie_Policy", to: "/cookies", key: "footerCookies" },
  { page: "Refund_Policy", to: "/refundPolicy", key: "footerRefund" },
];
const CACHE_KEY = "servo-legal-pages";

function usePublishedPages() {
  const [published, setPublished] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem(CACHE_KEY)) ?? null;
    } catch {
      return null;
    }
  });
  useEffect(() => {
    if (published) return;
    let alive = true;
    Promise.all(OPTIONAL_PAGES.map((p) => getJson(`/footerContent/get?page=${p.page}`))).then((results) => {
      if (!alive) return;
      const list = OPTIONAL_PAGES.filter((_, i) => results[i].ok && results[i].data?.footerContent?.content?.trim()).map((p) => p.page);
      setPublished(list);
      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify(list));
      } catch {
        // cache only
      }
    });
    return () => {
      alive = false;
    };
  }, [published]);
  return published ?? [];
}

export default function Footer() {
  const { langValue: t } = useLanguage();
  const goTo = useSectionLink();
  const published = usePublishedPages();

  const section = (id, label) => (
    <a href={`/#${id}`} onClick={goTo(id)} className="text-sm text-muted transition-colors hover:text-electric">
      {label}
    </a>
  );
  const page = (to, label) => (
    <Link to={to} className="text-sm text-muted transition-colors hover:text-electric">
      {label}
    </Link>
  );

  const columns = [
    {
      title: t.footerProduct,
      links: [section("features", t.navFeatures), section("platforms", t.footerSupported), section("how", t.navHow), page("/login", t.navActivate)],
    },
    {
      title: t.footerCompany,
      links: [section("about", t.footerAbout), section("reseller", t.footerResellerApply), section("contact", t.navContact)],
    },
    {
      title: t.footerLegal,
      links: [
        page("/privacyPolicy", t.footerPrivacy),
        page("/terms", t.footerTerms),
        ...OPTIONAL_PAGES.filter((p) => published.includes(p.page)).map((p) => page(p.to, t[p.key])),
      ],
    },
  ];

  return (
    <footer className="relative border-t border-line bg-surface/70">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link to="/" className="inline-flex items-center gap-2.5" aria-label="SERVO Player home">
            <img src={logo} alt="" className="h-10 w-10 object-contain" />
            <span className="font-display text-xl font-extrabold text-fg">SERVO</span>
          </Link>
          <p className="mt-4 font-display text-sm font-bold uppercase tracking-[0.25em] text-electric" dir="ltr">Feel the flow.</p>
          <p className="mt-2 max-w-xs text-sm text-muted">{t.footerTagline}</p>
          <p className="mt-4 max-w-xs text-xs text-subtle">{t.footerDisclaimer}</p>
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title} className="lg:col-span-2">
            <h3 className="text-sm font-bold text-fg">{c.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {c.links.map((l, i) => (
                <li key={i}>{l}</li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="lg:col-span-2">
          <h3 className="text-sm font-bold text-fg">{t.footerContact}</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 text-muted hover:text-electric" dir="ltr">
                <Mail size={15} aria-hidden="true" /> {CONTACT.email}
              </a>
            </li>
            <li>
              <a href={whatsappLink(t.waGreeting)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-electric">
                <MessageCircle size={15} aria-hidden="true" /> WhatsApp: <span dir="ltr">{CONTACT.whatsappHandle}</span>
              </a>
            </li>
            <li>
              <a href={CONTACT.telegramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-electric" dir="ltr">
                <TelegramIcon size={15} aria-hidden="true" /> Telegram: {CONTACT.telegramLabel}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-6 text-sm text-subtle sm:flex-row">
          <p>© {new Date().getFullYear()} SERVO Player. {t.footerRights}</p>
          <a href={whatsappLink(t.waGreeting)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-muted hover:text-whatsapp">
            <MessageCircle size={16} aria-hidden="true" /> {t.footerChat}
          </a>
        </div>
      </div>
    </footer>
  );
}
