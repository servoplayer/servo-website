import { useEffect, useState } from "react";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Coins,
  Compass,
  Heart,
  Lightbulb,
  Eye,
  LifeBuoy,
  Feather,
  Shield,
  GitBranch,
  KeyRound,
  ListVideo,
  MonitorSmartphone,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Users,
} from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import Reveal, { SectionHeader } from "./Reveal";
import { useSectionLink } from "../Navbar/Navbar";
import { fill, getJson, whatsappLink } from "../../lib/site";

/* ---------------- Reseller dashboard showcase ---------------- */
const MODULES = [
  { icon: BarChart3, title: "dashM1", text: "dashM1Text" },
  { icon: MonitorSmartphone, title: "dashM2", text: "dashM2Text" },
  { icon: KeyRound, title: "dashM3", text: "dashM3Text" },
  { icon: ListVideo, title: "dashM4", text: "dashM4Text" },
  { icon: Users, title: "dashM5", text: "dashM5Text" },
  { icon: GitBranch, title: "dashM6", text: "dashM6Text" },
  { icon: Coins, title: "dashM7", text: "dashM7Text" },
  { icon: ShieldCheck, title: "dashM8", text: "dashM8Text" },
];

/** Illustrative panel: shapes only, no invented figures. */
function DashboardMock({ t, active }) {
  const Icon = MODULES[active].icon;
  const tiles = [
    { label: t.dashMockDevices, icon: MonitorSmartphone },
    { label: t.dashMockCodes, icon: KeyRound },
    { label: t.dashMockResellers, icon: Users },
    { label: t.dashMockCredits, icon: Coins },
  ];
  const rows = [t.dashMockA1, t.dashMockA2, t.dashMockA3, t.dashMockA4];
  return (
    <div className="card overflow-hidden" aria-hidden="true">
      <div className="flex">
        <div className="hidden w-40 shrink-0 flex-col gap-1.5 border-e border-line bg-navy/60 p-3 sm:flex">
          <div className="mb-2 flex items-center gap-2 px-1">
            <span className="h-6 w-6 rounded-md bg-gradient-brand" />
            <span className="h-2.5 w-16 rounded bg-fg/20" />
          </div>
          {MODULES.slice(0, 7).map((m, i) => (
            <div key={m.title} className={`flex items-center gap-2 rounded-lg px-2 py-1.5 ${i === Math.min(active, 6) ? "bg-brand/20 text-electric" : "text-subtle"}`}>
              <m.icon size={13} />
              <span className={`h-2 rounded ${i === Math.min(active, 6) ? "w-16 bg-electric/50" : "w-14 bg-fg/10"}`} />
            </div>
          ))}
        </div>
        <div className="min-w-0 flex-1 p-4">
          <div className="flex items-center gap-2 rounded-lg border border-line bg-canvas/60 px-3 py-2 text-xs text-subtle">
            <Search size={13} /> {t.dashMockSearch}
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-brand text-white">
              <Icon size={15} />
            </span>
            <span className="font-display text-sm font-bold text-fg">{t[MODULES[active].title]}</span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-4">
            {tiles.map((tile) => (
              <div key={tile.label} className="rounded-xl border border-line bg-surface-2/60 p-3">
                <div className="flex items-center justify-between text-[11px] text-muted">
                  {tile.label}
                  <tile.icon size={12} className="text-electric" />
                </div>
                <div className="mt-2 h-4 w-12 rounded bg-fg/15" />
              </div>
            ))}
          </div>
          <div className="mt-3 grid gap-2 lg:grid-cols-5">
            <div className="rounded-xl border border-line bg-surface-2/60 p-3 lg:col-span-3">
              <div className="flex h-24 items-end gap-1.5">
                {[35, 55, 42, 70, 52, 80, 64, 92, 74, 88].map((h, i) => (
                  <span key={i} className="flex-1 rounded-t bg-gradient-to-t from-brand/60 to-electric/80" style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-line bg-surface-2/60 p-3 lg:col-span-2">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold text-fg">
                <Activity size={12} className="text-electric" /> {t.dashMockActivity}
              </p>
              <ul className="mt-2 space-y-1.5">
                {rows.map((r) => (
                  <li key={r} className="flex items-center gap-2 text-[11px] text-muted">
                    <span className="h-1.5 w-1.5 rounded-full bg-electric" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DashboardShowcase() {
  const { langValue: t } = useLanguage();
  const goTo = useSectionLink();
  const [active, setActive] = useState(0);
  const chips = (t.dashChips || "").split("|").filter(Boolean);

  return (
    <section id="dashboard" className="section overflow-hidden border-t border-line/60">
      <div className="bg-ambient pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="container-site relative">
        <SectionHeader eyebrow={t.dashEyebrow} title={t.dashHeading} subtitle={t.dashSubtitle} />
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <DashboardMock t={t} active={active} />
            <p className="mt-3 text-center text-xs text-subtle">{t.dashPreviewNote}</p>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-5">
            <div role="tablist" aria-label={t.dashHeading} className="grid grid-cols-2 gap-2">
              {MODULES.map((m, i) => (
                <button
                  key={m.title}
                  type="button"
                  role="tab"
                  aria-selected={active === i}
                  aria-controls="dash-module-panel"
                  onClick={() => setActive(i)}
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-start text-sm font-semibold transition-colors ${
                    active === i ? "border-electric/50 bg-electric/10 text-fg" : "border-line bg-card/60 text-muted hover:text-fg"
                  }`}
                >
                  <m.icon size={16} className={active === i ? "text-electric" : ""} aria-hidden="true" />
                  <span className="truncate">{t[m.title]}</span>
                </button>
              ))}
            </div>
            <div id="dash-module-panel" role="tabpanel" className="card mt-4 p-5">
              <p className="text-xs font-bold text-electric">0{active + 1}</p>
              <h3 className="mt-1 font-display text-xl font-bold text-fg">{t[MODULES[active].title]}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{t[MODULES[active].text]}</p>
            </div>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {chips.map((c) => (
                <li key={c} className="chip">{c}</li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal className="mt-12 flex flex-col items-center gap-4 text-center">
          <p className="font-display text-2xl font-bold text-fg">{t.dashCta}</p>
          <a href="/#reseller" onClick={goTo("reseller")} className="btn-primary px-6 py-3.5">
            {t.becomeReseller}
            <ArrowRight size={18} className="rtl:rotate-180" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Pricing (from the admin dashboard) ---------------- */
const money = (value, currency, locale) => {
  try {
    return new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 2 }).format(value);
  } catch {
    return `${value} ${currency}`;
  }
};

/**
 * Reseller credit packages managed in the admin dashboard
 * (GET /creditPackages). The section is not rendered when no package is
 * published or the API cannot be reached, so no placeholder prices appear.
 */
export function PricingSection() {
  const { langValue: t, selectedLanguage } = useLanguage();
  const [packages, setPackages] = useState([]);
  const locale = selectedLanguage === "ar" ? "ar-EG" : selectedLanguage;

  useEffect(() => {
    const controller = new AbortController();
    getJson("/creditPackages", { signal: controller.signal }).then((res) => {
      if (res.ok && Array.isArray(res.data?.packages)) setPackages(res.data.packages);
    });
    return () => controller.abort();
  }, []);

  if (!packages.length) return null;

  return (
    <section id="pricing" className="section border-t border-line/60 bg-surface/60">
      <div className="container-site">
        <SectionHeader eyebrow={t.pricingEyebrow} title={t.pricingHeading} subtitle={t.pricingSubtitle} />
        <div className="mt-14 flex flex-wrap justify-center gap-5">
          {packages.map((p, i) => (
            <Reveal
              key={p._id}
              delay={(i % 3) * 80}
              className={`card card-hover relative flex w-full flex-col p-6 sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)] ${p.highlighted ? "border-electric/60 ring-1 ring-electric/40" : ""}`}
            >
              {p.badge && (
                <span className="absolute -top-3 start-6 inline-flex items-center gap-1 rounded-full bg-gradient-brand px-3 py-1 text-xs font-bold text-white shadow-lg">
                  <Star size={12} aria-hidden="true" /> {p.badge}
                </span>
              )}
              <h3 className="font-display text-xl font-bold text-fg">{p.name}</h3>
              <p className="mt-1 text-sm text-muted">
                {Number(p.credits).toLocaleString(locale)} {t.pricingCredits}
              </p>
              <p className="mt-5 font-display text-4xl font-extrabold tracking-tight text-fg">{money(p.price, p.currency, locale)}</p>
              {p.pricePerCredit !== null && (
                <p className="mt-1 text-sm text-electric">
                  {money(p.pricePerCredit, p.currency, locale)} {t.pricingPerCredit}
                </p>
              )}
              <a
                href={whatsappLink(fill(t.pricingWhatsapp, { name: p.name, credits: p.credits }))}
                target="_blank"
                rel="noopener noreferrer"
                className={`${p.highlighted ? "btn-primary" : "btn-secondary"} mt-6 w-full`}
              >
                {t.pricingCta}
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal className="card relative mt-10 overflow-hidden p-7 sm:p-9">
          <div className="pointer-events-none absolute -end-20 -top-20 h-64 w-64 rounded-full bg-electric/20 blur-3xl" aria-hidden="true" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h3 className="flex items-center gap-2 font-display text-2xl font-bold text-fg">
                <Sparkles size={22} className="text-electric" aria-hidden="true" /> {t.pricingOfferTitle}
              </h3>
              <p className="mt-2 text-muted">{t.pricingOfferText}</p>
              <p className="mt-2 text-xs text-subtle">{t.pricingOfferNote}</p>
            </div>
            <a href={whatsappLink(t.waGreeting)} target="_blank" rel="noopener noreferrer" className="btn-primary shrink-0 px-6 py-3.5">
              {t.pricingOfferCta}
              <ArrowRight size={18} className="rtl:rotate-180" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Vision, mission & values ---------------- */
const VALUES = [
  { key: 'valuesComfort', icon: Heart },
  { key: 'valuesInnovation', icon: Lightbulb },
  { key: 'valuesSimplicity', icon: Feather },
  { key: 'valuesTransparency', icon: Eye },
  { key: 'valuesTrust', icon: Shield },
  { key: 'valuesSupport', icon: LifeBuoy },
];
export function VisionSection() {
  const { langValue: t } = useLanguage();
  const cards = [
    { icon: Compass, title: t.visionTitle, body: t.visionBody },
    { icon: Target, title: t.missionTitle, body: t.missionBody },
  ];
  return (
    <section id="about" className="section">
      <div className="container-site">
        <SectionHeader eyebrow={t.visionEyebrow} title={t.visionHeading} />
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 100} className="card card-hover p-7">
              <span className="icon-tile">
                <c.icon size={22} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-fg">{c.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{c.body}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12">
          <h3 className="text-center font-display text-xl font-bold text-fg">{t.valuesTitle}</h3>
          <p className="mt-1 text-center text-sm text-muted">{t.valuesSubtitle}</p>
          <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {VALUES.map((v) => (
              <li key={v.key} className="card p-4 text-center">
                <v.icon size={20} className="mx-auto text-electric" aria-hidden="true" />
                <p className="mt-2 font-semibold text-fg">{t[v.key]}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{t[v.key + 'Desc']}</p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="mx-auto mt-8 max-w-3xl text-center text-sm text-subtle">{t.visionRoadmap}</Reveal>
      </div>
    </section>
  );
}

/* ---------------- FAQ (managed in the admin dashboard) ---------------- */
export function FaqSection() {
  const { langValue: t } = useLanguage();
  const [faqs, setFaqs] = useState([]);
  const [open, setOpen] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    getJson("/faq/get", { signal: controller.signal }).then((res) => {
      if (res.ok && Array.isArray(res.data?.allFaq)) setFaqs(res.data.allFaq);
    });
    return () => controller.abort();
  }, []);

  if (!faqs.length) return null;

  return (
    <section id="faq" className="section border-t border-line/60">
      <div className="container-site max-w-4xl">
        <SectionHeader eyebrow={t.faqEyebrow} title={t.faqHeading} subtitle={t.faqSubtitle} />
        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f._id ?? i} className="card overflow-hidden">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-start font-semibold text-fg"
                  >
                    {f.question}
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-electric transition-transform ${isOpen ? "rotate-45" : ""}`} aria-hidden="true">
                      +
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="whitespace-pre-line px-6 pb-6 text-[15px] leading-relaxed text-muted">
                    {f.answer}
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

