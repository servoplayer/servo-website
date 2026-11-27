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
    <section id="reseller" aria-labelledby="reseller-title" className="relative scroll-mt-20 border-t border-white/5 py-20 lg:py-28">
      <div className="mx-auto w-full max-w-7xl 2xl:max-w-[96rem] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-20">
          {/* Pitch */}
          <div className="lg:col-span-5">
            <p className="text-sm 2xl:text-base font-bold uppercase tracking-[0.18em] text-[#1CF1FF]">
              {t.resellerEyebrow}
            </p>
            <h2 id="reseller-title" className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] 2xl:text-6xl font-bold leading-tight text-white">
              {t.resellerTitle}
            </h2>
            <p className="mt-5 text-lg 2xl:text-xl leading-relaxed text-white/75">{t.resellerLead}</p>

            <a
              href="#reseller-form"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#0066CC] to-[#1CF1FF] px-6 py-3 font-bold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white lg:hidden"
            >
              {t.resellerApplyNow}
              <i className="ri-arrow-down-line" aria-hidden="true"></i>
            </a>

            <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {BENEFITS.map(({ icon, title, desc }) => (
                <li key={title} className="flex gap-4 py-4">
                  <span className="mt-0.5 flex h-10 w-10 2xl:h-12 2xl:w-12 flex-shrink-0 items-center justify-center rounded-lg bg-[#1CF1FF]/10 text-[#1CF1FF]">
                    <i className={`${icon} text-xl 2xl:text-2xl`} aria-hidden="true"></i>
                  </span>
                  <div>
                    <h3 className="font-semibold text-white 2xl:text-lg">{t[title]}</h3>
                    <p className="mt-0.5 text-sm 2xl:text-base leading-relaxed text-white/65">{t[desc]}</p>
                  </div>
                </li>
              ))}
            </ul>

            <h3 className="mt-10 text-sm 2xl:text-base font-bold uppercase tracking-[0.18em] text-white/60">
              {t.resellerStepsTitle}
            </h3>
            <ol className="mt-5 space-y-5">
              {STEPS.map(({ title, desc }, index) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-8 w-8 2xl:h-10 2xl:w-10 flex-shrink-0 items-center justify-center rounded-full border border-[#1CF1FF]/50 text-sm 2xl:text-base font-bold text-[#1CF1FF]">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-white 2xl:text-lg">{t[title]}</p>
                    <p className="mt-0.5 text-sm 2xl:text-base leading-relaxed text-white/65">{t[desc]}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Application */}
          <div className="lg:col-span-7">
            <div
              id="reseller-form"
              className="scroll-mt-24 rounded-2xl border border-white/10 bg-[#0f1424] p-5 sm:p-8 2xl:p-10 shadow-2xl shadow-black/30"
            >
              <ResellerApplicationForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
