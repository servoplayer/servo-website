import { Link } from "react-router-dom";
import { ArrowRight, Info, Sparkles, Tv } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { useSectionLink } from "../Navbar/Navbar";
import shotHome from "../../assets/Image/shot-home.webp";

export default function Hero() {
  const { langValue: t } = useLanguage();
  const goTo = useSectionLink();
  const loggedIn = Boolean(localStorage.getItem("authToken"));

  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-28 sm:pt-32 lg:pb-28 lg:pt-40">
      <div className="bg-ambient pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute -end-40 top-24 h-[420px] w-[420px] rounded-full bg-electric/20 blur-[120px]" aria-hidden="true" />

      <div className="container-site relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="animate-fade-up lg:col-span-6">
          <span className="eyebrow">
            <Sparkles size={13} aria-hidden="true" />
            {t.heroEyebrow}
          </span>
          <h1 className="h-display mt-6 text-5xl leading-[0.95] sm:text-6xl lg:text-7xl xl:text-[5.5rem]" dir="ltr">
            <span className="text-gradient">{t.heroTitle}</span>
          </h1>
          <p className="mt-5 font-display text-xl font-semibold text-fg sm:text-2xl">{t.heroTagline}</p>
          <p className="lead mt-4 max-w-xl">{t.heroBody}</p>
          <p className="mt-3 flex max-w-xl items-start gap-2 text-sm text-subtle">
            <Info size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
            {t.heroNote}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to={loggedIn ? "/manageplaylist" : "/login"} className="btn-primary px-6 py-3.5">
              <Tv size={18} aria-hidden="true" />
              {loggedIn ? t.navMyAccount : t.heroCtaPrimary}
            </Link>
            <a href="/#features" onClick={goTo("features")} className="btn-secondary px-6 py-3.5">
              {t.heroCtaSecondary}
              <ArrowRight size={18} className="rtl:rotate-180" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
            </span>
            {t.heroAvailability}
          </p>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-2xl animate-fade-up [animation-delay:150ms]">
            {/* TV frame */}
            <div className="relative rounded-[1.6rem] border border-line-strong/70 bg-gradient-to-b from-surface-2 to-card p-2.5 shadow-[0_40px_120px_-40px_rgb(var(--electric)/0.55)]">
              <div className="overflow-hidden rounded-[1.1rem] border border-line bg-black">
                <img src={shotHome} alt={t.heroShotAlt} className="aspect-video w-full object-cover" width="1914" height="1082" fetchpriority="high" />
              </div>
            </div>
            <div className="mx-auto h-3 w-1/3 rounded-b-2xl bg-gradient-to-b from-line-strong to-transparent" aria-hidden="true" />

            <div className="absolute -start-3 top-8 hidden animate-float items-center gap-2 rounded-xl border border-line bg-card/90 px-3.5 py-2.5 text-sm font-semibold text-fg shadow-xl backdrop-blur sm:flex">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-brand text-white">
                <Sparkles size={14} aria-hidden="true" />
              </span>
              {t.heroBadgeAi}
            </div>
            <div className="absolute -end-3 bottom-10 hidden animate-float items-center gap-2 rounded-xl border border-line bg-card/90 px-3.5 py-2.5 text-sm font-semibold text-fg shadow-xl backdrop-blur [animation-delay:1.5s] sm:flex">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-success/15 text-success">
                <Tv size={14} aria-hidden="true" />
              </span>
              {t.heroBadgeTv}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
