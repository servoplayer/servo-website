import { Link } from "react-router-dom";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Clock3,
  Download,
  Gauge,
  KeyRound,
  LayoutDashboard,
  Lock,
  Monitor,
  MonitorPlay,
  Rocket,
  Smartphone,
  Sparkles,
  Tv,
  Wand2,
  Zap,
} from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import Reveal, { SectionHeader } from "./Reveal";
import { useState } from "react";
import shotHome from "../../assets/Image/shot-home.webp";
import shotMovies from "../../assets/Image/shot-movies.webp";
import shotSort from "../../assets/Image/shot-series-sort.webp";
import shotSettings from "../../assets/Image/shot-settings.webp";

/* ---------------- Why SERVO ---------------- */
const WHY = [
  { icon: Zap, title: "why1Title", text: "why1Text" },
  { icon: Brain, title: "why2Title", text: "why2Text" },
  { icon: Gauge, title: "why3Title", text: "why3Text" },
  { icon: LayoutDashboard, title: "why4Title", text: "why4Text" },
];

export function WhySection() {
  const { langValue: t } = useLanguage();
  return (
    <section id="why" className="section border-t border-line/60">
      <div className="container-site">
        <SectionHeader eyebrow={t.navWhy} title={t.whyTitle} subtitle={t.whySubtitle} />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((item, i) => (
            <Reveal key={item.title} delay={i * 80} className="card card-hover group relative overflow-hidden p-6">
              <span className="absolute end-5 top-4 font-display text-5xl font-extrabold text-fg/[0.06] transition-colors group-hover:text-electric/15" aria-hidden="true">
                0{i + 1}
              </span>
              <span className="icon-tile">
                <item.icon size={22} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-fg">{t[item.title]}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{t[item.text]}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- AI ---------------- */
export function AiSection() {
  const { langValue: t } = useLanguage();
  return (
    <section id="ai" className="section overflow-hidden bg-surface/60">
      <div className="pointer-events-none absolute -start-32 top-1/3 h-96 w-96 rounded-full bg-brand/20 blur-[120px]" aria-hidden="true" />
      <div className="container-site relative grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <span className="eyebrow">
            <Sparkles size={13} aria-hidden="true" /> {t.aiEyebrow}
          </span>
          <h2 className="h-section mt-4">{t.aiTitle}</h2>
          <p className="lead mt-4">{t.aiText}</p>
          <ul className="mt-8 space-y-4">
            <li className="card flex items-start gap-4 p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-success/15 text-success">
                <CheckCircle2 size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-success">{t.aiAvailable}</p>
                <p className="mt-0.5 font-semibold text-fg">{t.aiAvailableText}</p>
              </div>
            </li>
            <li className="card flex items-start gap-4 p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-warning/15 text-warning">
                <Clock3 size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-warning">{t.aiDev}</p>
                <p className="mt-0.5 font-semibold text-fg">{t.aiDevText}</p>
              </div>
            </li>
          </ul>
          <p className="mt-6 font-display text-lg font-semibold text-gradient">{t.aiMore}</p>
        </Reveal>
        <Reveal delay={120} className="relative">
          <div className="card overflow-hidden p-2">
            <img src={shotMovies} alt={t.aiShotAlt} loading="lazy" className="w-full rounded-xl" width="1908" height="1094" />
          </div>
          <div className="absolute -bottom-5 start-6 flex items-center gap-2 rounded-xl border border-line bg-card px-4 py-2.5 text-sm font-semibold text-fg shadow-xl">
            <Wand2 size={16} className="text-electric" aria-hidden="true" />
            {t.heroBadgeAi}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Features ---------------- */
const FEATURES = [
  { icon: MonitorPlay, title: "f1Title", text: "f1Text" },
  { icon: Zap, title: "f2Title", text: "f2Text" },
  { icon: KeyRound, title: "f3Title", text: "f3Text" },
  { icon: Sparkles, title: "f4Title", text: "f4Text" },
  { icon: Lock, title: "f5Title", text: "f5Text" },
  { icon: Rocket, title: "f6Title", text: "f6Text" },
];

export function FeaturesSection() {
  const { langValue: t } = useLanguage();
  return (
    <section id="features" className="section">
      <div className="container-site">
        <SectionHeader eyebrow={t.featuresEyebrow} title={t.featuresHeading} />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 80} className="card card-hover flex gap-4 p-6">
              <span className="icon-tile">
                <f.icon size={22} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-fg">{t[f.title]}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{t[f.text]}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- How it works ---------------- */
const STEPS = [
  { icon: Download, title: "how1Title", text: "how1Text" },
  { icon: KeyRound, title: "how2Title", text: "how2Text" },
  { icon: Sparkles, title: "how3Title", text: "how3Text" },
];

export function HowSection() {
  const { langValue: t } = useLanguage();
  return (
    <section id="how" className="section border-y border-line/60 bg-surface/60">
      <div className="container-site">
        <SectionHeader eyebrow={t.howEyebrow} title={t.howHeading} />
        <ol className="relative mt-14 grid gap-6 lg:grid-cols-3">
          <span className="absolute inset-x-[16%] top-11 hidden h-px bg-gradient-to-r from-transparent via-electric/50 to-transparent lg:block" aria-hidden="true" />
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 100} className="card relative p-7 text-center">
              <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-brand text-white shadow-[0_14px_40px_-14px_rgb(var(--electric)/0.8)]">
                <s.icon size={28} aria-hidden="true" />
              </span>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-electric">
                {t.howStep} 0{i + 1}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-fg">{t[s.title]}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{t[s.text]}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-10 text-center">
          <Link to={localStorage.getItem("authToken") ? "/manageplaylist" : "/login"} className="btn-primary px-6 py-3.5">
            {t.howCta}
            <ArrowRight size={18} className="rtl:rotate-180" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Real app screenshots ---------------- */
// Real captures of the SERVO Player TV app (no mockups). Shown at their own
// aspect ratio inside a TV frame; nothing is cropped or stretched.
const SHOTS = [
  { key: "galleryHome", text: "galleryHomeText", src: shotHome, w: 1914, h: 1082 },
  { key: "galleryMovies", text: "galleryMoviesText", src: shotMovies, w: 1908, h: 1094 },
  { key: "gallerySort", text: "gallerySortText", src: shotSort, w: 1914, h: 1056 },
  { key: "gallerySettings", text: "gallerySettingsText", src: shotSettings, w: 1914, h: 1042 },
];

export function ShowcaseSection() {
  const { langValue: t } = useLanguage();
  const [active, setActive] = useState(0);
  const shot = SHOTS[active];
  return (
    <section id="showcase" className="section overflow-hidden border-t border-line/60">
      <div className="bg-ambient pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-site relative">
        <SectionHeader eyebrow={t.galleryEyebrow} title={t.galleryHeading} subtitle={t.gallerySub} />
        <div className="mt-12 grid items-center gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <div className="rounded-[1.4rem] border border-line-strong/70 bg-gradient-to-b from-surface-2 to-card p-2 shadow-[0_40px_120px_-40px_rgb(var(--electric)/0.5)] sm:p-2.5">
              <div className="overflow-hidden rounded-[1rem] border border-line bg-black">
                <img
                  key={shot.src}
                  src={shot.src}
                  alt={t[shot.key]}
                  width={shot.w}
                  height={shot.h}
                  loading="lazy"
                  className="h-auto w-full animate-fade-up object-contain"
                  style={{ aspectRatio: `${shot.w} / ${shot.h}` }}
                />
              </div>
            </div>
            <div className="mx-auto h-3 w-1/3 rounded-b-2xl bg-gradient-to-b from-line-strong to-transparent" aria-hidden="true" />
          </Reveal>
          <Reveal delay={100} className="lg:col-span-4">
            <ul role="tablist" aria-label={t.galleryHeading} className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {SHOTS.map((s, i) => (
                <li key={s.key}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active === i}
                    onClick={() => setActive(i)}
                    className={`flex w-full gap-3 rounded-xl border p-3 text-start transition-colors ${
                      active === i ? "border-electric/50 bg-electric/10" : "border-line bg-card/60 hover:border-line-strong"
                    }`}
                  >
                    <img src={s.src} alt="" width="96" height="54" loading="lazy" className="h-[54px] w-24 shrink-0 rounded-md border border-line object-cover" />
                    <span className="min-w-0">
                      <span className={`block font-semibold ${active === i ? "text-fg" : "text-muted"}`}>{t[s.key]}</span>
                      <span className="mt-0.5 block text-sm leading-snug text-muted">{t[s.text]}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Platforms ---------------- */
// Same list as the official SERVO Player site.
const AVAILABLE = [
  { name: "Samsung Smart TV (Tizen)", icon: Tv },
  { name: "LG Smart TV (webOS)", icon: Tv },
  { name: "Android Mobile", icon: Smartphone },
  { name: "Android TV / Google TV", icon: Tv },
  { name: "Sony Smart TV", icon: Tv },
  { name: "Amazon Fire TV", icon: Tv },
];
const SOON = [
  { name: "Roku", icon: Tv },
  { name: "Microsoft", icon: Monitor },
  { name: "Windows", icon: MonitorPlay },
  { name: "VIDAA", icon: Tv },
  { name: "iOS", icon: Smartphone },
];

export function PlatformsSection() {
  const { langValue: t } = useLanguage();
  return (
    <section id="platforms" className="section">
      <div className="container-site">
        <SectionHeader eyebrow={t.platformsEyebrow} title={t.platformsHeading} />

        {/* Android: one app for the phone and the TV. */}
        <Reveal className="card relative mt-12 overflow-hidden p-6 sm:p-8">
          <div className="pointer-events-none absolute -end-24 -top-24 h-72 w-72 rounded-full bg-success/15 blur-3xl" aria-hidden="true" />
          <div className="relative grid items-center gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <p className="font-display text-2xl font-bold text-fg sm:text-3xl">{t.platformsLead}</p>
              <p className="mt-2 max-w-2xl text-muted">{t.platformsLeadText}</p>
            </div>
            <div className="flex gap-3">
              {[
                { icon: Smartphone, label: t.platformsPhone },
                { icon: Tv, label: t.platformsTv },
              ].map((d) => (
                <div key={d.label} className="flex w-36 flex-col items-center gap-2 rounded-2xl border border-success/30 bg-success/10 px-3 py-4 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/15 text-success">
                    <d.icon size={26} aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-fg">{d.label}</span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-success">{t.platformsAvailable}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-6 lg:grid-cols-5">
          <Reveal className="card relative overflow-hidden p-6 lg:col-span-3">
            <div className="pointer-events-none absolute -end-16 -top-16 h-48 w-48 rounded-full bg-success/15 blur-3xl" aria-hidden="true" />
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-success">
              <CheckCircle2 size={16} aria-hidden="true" /> {t.platformsAvailable}
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {AVAILABLE.map((p) => (
                <li key={p.name} className="flex items-center gap-3 rounded-xl border border-success/30 bg-success/10 px-4 py-3.5 font-semibold text-fg">
                  <p.icon size={20} className="shrink-0 text-success" aria-hidden="true" />
                  {p.name}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted">{t.platformsStoreNote}</p>
          </Reveal>
          <Reveal delay={100} className="card p-6 lg:col-span-2">
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-muted">
              <Clock3 size={16} aria-hidden="true" /> {t.platformsSoon}
            </p>
            <ul className="mt-5 grid gap-3">
              {SOON.map((p) => (
                <li key={p.name} className="flex items-center gap-3 rounded-xl border border-line bg-surface-2/50 px-4 py-3 text-[15px] font-medium text-muted">
                  <p.icon size={18} aria-hidden="true" />
                  {p.name}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal className="mt-8 text-center font-display text-lg font-semibold text-fg">
          <span className="text-gradient">{t.platformsGoal}</span>
        </Reveal>
      </div>
    </section>
  );
}
