import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Check, ChevronDown, Globe, Menu, MessageCircle, Moon, Store, Sun, Tv, X } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { useTheme } from "../../lib/useTheme";
import { whatsappLink } from "../../lib/site";
import logo from "../../assets/Image/servo-mark.png";

const LANGS = [
  { code: "en", label: "English", short: "EN" },
  { code: "ar", label: "العربية", short: "AR" },
  { code: "es", label: "Español", short: "ES" },
  { code: "pt", label: "Português", short: "PT" },
];

const SECTIONS = [
  { id: "home", key: "navHome" },
  { id: "why", key: "navWhy" },
  { id: "features", key: "navFeatures" },
  { id: "how", key: "navHow" },
  { id: "reseller", key: "navResellers" },
  { id: "contact", key: "navContact" },
];

const isLoggedIn = () => Boolean(localStorage.getItem("authToken"));

/** Scrolls to a home-page section, navigating home first when needed. */
export function useSectionLink() {
  const location = useLocation();
  const navigate = useNavigate();
  return (id) => (event) => {
    event?.preventDefault();
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", id === "home" ? "/" : `/#${id}`);
    }
  };
}

function LanguageMenu({ compact = false }) {
  const { selectedLanguage, changeLanguage, langValue: t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = LANGS.find((l) => l.code === selectedLanguage) ?? LANGS[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.navLanguage}: ${current.label}`}
        className="btn-ghost btn-sm gap-1.5"
      >
        <Globe size={16} aria-hidden="true" />
        <span className="text-xs font-bold">{current.short}</span>
        {!compact && <ChevronDown size={14} aria-hidden="true" className={`transition-transform ${open ? "rotate-180" : ""}`} />}
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={t.navLanguage}
          className="absolute end-0 top-full z-50 mt-2 w-44 animate-fade-up overflow-hidden rounded-xl border border-line bg-card p-1 shadow-2xl"
        >
          {LANGS.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                role="option"
                aria-selected={l.code === selectedLanguage}
                onClick={() => {
                  changeLanguage(l.code);
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-fg hover:bg-surface-2"
              >
                <span>{l.label}</span>
                {l.code === selectedLanguage && <Check size={15} className="text-electric" aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Navbar() {
  const { langValue: t } = useLanguage();
  const { dark, toggle } = useTheme();
  const location = useLocation();
  const goTo = useSectionLink();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const loggedIn = isLoggedIn();
  const onHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view (home page only).
  useEffect(() => {
    if (!onHome || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    const timer = setTimeout(() => {
      SECTIONS.forEach((s) => {
        const el = document.getElementById(s.id);
        if (el) observer.observe(el);
      });
    }, 0);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [onHome]);

  useEffect(() => setMenuOpen(false), [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [menuOpen]);

  const accountLink = loggedIn ? "/manageplaylist" : "/login";
  const linkCls = (id) =>
    `relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      onHome && active === id ? "text-fg" : "text-muted hover:text-fg"
    }`;

  return (
    <header
      id="navbar"
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen ? "border-b border-line/70 bg-canvas/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav className="container-site flex h-16 items-center gap-3 lg:h-[72px]" aria-label="Main">
        <Link to="/" onClick={goTo("home")} className="flex shrink-0 items-center gap-2.5" aria-label="SERVO Player home">
          <img src={logo} alt="" className="h-9 w-9 object-contain drop-shadow-[0_6px_16px_rgba(0,184,241,0.35)]" />
          <span className="font-display text-lg font-extrabold tracking-tight text-fg">SERVO</span>
        </Link>

        <ul className="mx-auto hidden items-center gap-0.5 xl:flex">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a href={`/#${s.id}`} onClick={goTo(s.id)} className={linkCls(s.id)} aria-current={onHome && active === s.id ? "true" : undefined}>
                {t[s.key]}
                {onHome && active === s.id && <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-brand" aria-hidden="true" />}
              </a>
            </li>
          ))}
        </ul>

        <div className="ms-auto flex items-center gap-1 xl:ms-0">
          <LanguageMenu />
          <button type="button" onClick={toggle} className="btn-ghost btn-sm" aria-label={dark ? t.themeToLight : t.themeToDark}>
            {dark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
          </button>
          <a
            href={whatsappLink(t.waGreeting)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost btn-sm hidden text-whatsapp sm:inline-flex"
            aria-label={t.contactWhatsapp}
          >
            <MessageCircle size={18} aria-hidden="true" />
          </a>
          <Link to={accountLink} className="btn-secondary btn-sm hidden md:inline-flex">
            <Tv size={16} aria-hidden="true" />
            {loggedIn ? t.navMyAccount : t.navActivate}
          </Link>
          <a href="/#reseller" onClick={goTo("reseller")} className="btn-primary btn-sm hidden lg:inline-flex">
            <Store size={16} aria-hidden="true" />
            {t.becomeReseller}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="btn-ghost btn-sm xl:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t.navClose : t.navMenu}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-canvas/95 backdrop-blur-xl xl:hidden">
          <div className="container-site flex flex-col gap-1 py-6">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`/#${s.id}`}
                onClick={(e) => {
                  goTo(s.id)(e);
                  setMenuOpen(false);
                }}
                className="rounded-xl px-4 py-3 text-lg font-semibold text-fg hover:bg-surface-2"
              >
                {t[s.key]}
              </a>
            ))}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Link to={accountLink} className="btn-secondary">
                <Tv size={18} aria-hidden="true" />
                {loggedIn ? t.navMyAccount : t.navActivate}
              </Link>
              <a
                href="/#reseller"
                onClick={(e) => {
                  goTo("reseller")(e);
                  setMenuOpen(false);
                }}
                className="btn-primary"
              >
                <Store size={18} aria-hidden="true" />
                {t.becomeReseller}
              </a>
              <a href={whatsappLink(t.waGreeting)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp sm:col-span-2">
                <MessageCircle size={18} aria-hidden="true" />
                {t.contactWhatsapp}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
