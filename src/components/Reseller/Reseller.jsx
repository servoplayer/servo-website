import { useEffect } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import ResellerApplicationForm from "./ResellerApplicationForm";

const BENEFITS = [
  { icon: "ri-shield-check-line", title: "resellerBenefitOfficial", desc: "resellerBenefitOfficialDesc" },
  { icon: "ri-tv-2-line", title: "resellerBenefitActivate", desc: "resellerBenefitActivateDesc" },
  { icon: "ri-dashboard-3-line", title: "resellerBenefitManage", desc: "resellerBenefitManageDesc" },
  { icon: "ri-price-tag-3-line", title: "whyChooseUsPricing", desc: "whyChooseUsPricingDesc" },
  { icon: "ri-customer-service-2-line", title: "resellerBenefitSupport", desc: "resellerBenefitSupportDesc" },
];

const STEPS = [
  { title: "resellerStep1", desc: "resellerStep1Desc" },
  { title: "resellerStep2", desc: "resellerStep2Desc" },
  { title: "resellerStep3", desc: "resellerStep3Desc" },
];

// Deep links (/#reseller, /#reseller-form) arrive while the home page loader is still
// showing, so the browser cannot jump to the anchor itself. Scroll once we are mounted.
function useScrollToHash() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id !== "reseller" && id !== "reseller-form") return;
    const el = document.getElementById(id);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
  }, []);
}

export default function Reseller() {
  const { langValue: t } = useLanguage();
  useScrollToHash();

  return (
    <section id="reseller" aria-labelledby="reseller-title" className="relative scroll-mt-20 border-t border-line py-20 lg:py-28">
      <div className="bg-ambient pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-site relative">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-20">
          {/* Pitch */}
          <div className="lg:col-span-5">
            <span className="eyebrow">{t.resellerEyebrow}</span>
            <h2 id="reseller-title" className="h-section mt-4">
              {t.resellerTitle}
            </h2>
            <p className="mt-5 text-lg 2xl:text-xl leading-relaxed text-muted">{t.resellerLead}</p>

            <a
              href="#reseller-form"
              className="btn-primary mt-7 lg:hidden"
            >
              {t.resellerApplyNow}
              <i className="ri-arrow-down-line" aria-hidden="true"></i>
            </a>

            <ul className="mt-10 divide-y divide-line border-y border-line">
              {BENEFITS.map(({ icon, title, desc }) => (
                <li key={title} className="flex gap-4 py-4">
                  <span className="icon-tile mt-0.5 h-10 w-10 text-lg">
                    <i className={`${icon} text-xl 2xl:text-2xl`} aria-hidden="true"></i>
                  </span>
                  <div>
                    <h3 className="font-semibold text-fg 2xl:text-lg">{t[title]}</h3>
                    <p className="mt-0.5 text-sm 2xl:text-base leading-relaxed text-muted">{t[desc]}</p>
                  </div>
                </li>
              ))}
            </ul>

            <h3 className="mt-10 text-sm 2xl:text-base font-bold uppercase tracking-[0.18em] text-muted">
              {t.resellerStepsTitle}
            </h3>
            <ol className="mt-5 space-y-5">
              {STEPS.map(({ title, desc }, index) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-8 w-8 2xl:h-10 2xl:w-10 flex-shrink-0 items-center justify-center rounded-full border border-electric/50 text-sm 2xl:text-base font-bold text-electric">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-fg 2xl:text-lg">{t[title]}</p>
                    <p className="mt-0.5 text-sm 2xl:text-base leading-relaxed text-muted">{t[desc]}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Application */}
          <div className="lg:col-span-7">
            <div
              id="reseller-form"
              className="card scroll-mt-24 p-5 sm:p-8 2xl:p-10"
            >
              <ResellerApplicationForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
