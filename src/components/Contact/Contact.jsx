import { useLanguage } from "../../contexts/LanguageContext";

export default function Contact() {
  const { langValue } = useLanguage();
  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {langValue["contactTitle"]}
            </h2>
            <p className="text-xl text-white/70">
              {langValue["contactSubtitle"]}
            </p>
          </div>

          {/* Grid Layout */}
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/20 h-full">
                <h3 className="text-2xl font-bold text-white mb-8">
                  {langValue["contactGetInTouch"]}
                </h3>

                <div className="space-y-6">
                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-[#0066CC] to-[#1CF1FF] flex items-center justify-center">
                      <i className="ri-mail-line text-2xl text-white"></i>
                    </div>
                    <div>
                      <div className="text-white/60 text-sm mb-1">
                        {langValue["contactEmail"]}
                      </div>
                      <div className="text-white font-semibold">
                        servoplayer4@gmail.com
                      </div>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-[#0066CC] to-[#1CF1FF] flex items-center justify-center">
                      <i className="ri-phone-line text-2xl text-white"></i>
                    </div>
                    <div>
                      <div className="text-white/60 text-sm mb-1">
                        {langValue["phoneLabel"] || "Phone"}
                      </div>
                      <a href="tel:+971547174492" className="block text-white font-semibold hover:text-[#1CF1FF] transition-colors">+971 547 174 492</a>
                      <a href="tel:+201224906650" className="block text-white font-semibold hover:text-[#1CF1FF] transition-colors">+201 224 906 650</a>
                    </div>
                  </div>

                  {/* Support */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-[#0066CC] to-[#1CF1FF] flex items-center justify-center">
                      <i className="ri-customer-service-2-line text-2xl text-white"></i>
                    </div>
                    <div>
                      <div className="text-white/60 text-sm mb-1">
                        {langValue["contactSupport"]}
                      </div>
                      <div className="text-white font-semibold">
                        {langValue["contactSupportAvailable"]}
                      </div>
                    </div>
                  </div>

                  {/* Response Time */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-[#0066CC] to-[#1CF1FF] flex items-center justify-center">
                      <i className="ri-time-line text-2xl text-white"></i>
                    </div>
                    <div>
                      <div className="text-white/60 text-sm mb-1">
                        {langValue["contactResponseTime"]}
                      </div>
                      <div className="text-white font-semibold">
                        {langValue["contactResponseTimeValue"]}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                {/* <div className="mt-12 pt-8 border-t border-white/10">
                  <h4 className="text-white font-semibold mb-4">
                    {langValue["contactFollowUs"]}
                  </h4>
                  <div className="flex gap-3">
                    {[
                      "ri-facebook-fill",
                      "ri-twitter-x-line",
                      "ri-instagram-line",
                      "ri-linkedin-fill",
                    ].map((icon) => (
                      <button
                        key={icon}
                        className="w-12 h-12 rounded-full bg-white/10 hover:bg-gradient-to-br hover:from-[#0066CC] hover:to-[#1CF1FF] flex items-center justify-center transition-all duration-300 cursor-pointer"
                      >
                        <i className={`${icon} text-xl text-white`}></i>
                      </button>
                    ))}
                  </div>
                </div> */}
              </div>
            </div>

            {/* Reseller applications are handled by the form in the Reseller section (#reseller). */}
            <div>
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/20 h-full flex flex-col">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1CF1FF]/10 text-[#1CF1FF]">
                  <i className="ri-store-2-line text-2xl" aria-hidden="true"></i>
                </span>
                <h3 className="mt-6 text-2xl font-bold text-white">
                  {langValue["contactResellerTitle"]}
                </h3>
                <p className="mt-3 text-white/70 leading-relaxed">
                  {langValue["contactResellerText"]}
                </p>
                <ul className="mt-6 space-y-3">
                  {["resellerBenefitOfficial", "resellerBenefitActivate", "resellerBenefitManage", "resellerBenefitSupport"].map((key) => (
                    <li key={key} className="flex items-start gap-3 text-white/85">
                      <i className="ri-check-line mt-0.5 text-lg text-[#1CF1FF]" aria-hidden="true"></i>
                      <span>{langValue[key]}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#reseller-form"
                  className="mt-8 inline-flex items-center justify-center gap-2 self-start rounded-lg bg-gradient-to-r from-[#0066CC] to-[#1CF1FF] px-7 py-3.5 font-bold text-white hover:shadow-lg hover:shadow-[#1CF1FF]/30 transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {langValue["becomeReseller"]}
                  <i className="ri-arrow-right-line rtl:rotate-180" aria-hidden="true"></i>
                </a>
                <div className="mt-auto pt-8">
                  <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between">
                    <p className="text-sm text-white/60">{langValue["contactOtherQuestions"]}</p>
                    <a
                      href="mailto:servoplayer4@gmail.com"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#1CF1FF] transition-colors whitespace-nowrap"
                    >
                      <i className="ri-mail-line" aria-hidden="true"></i>
                      {langValue["contactEmailUs"]}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
