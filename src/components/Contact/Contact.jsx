import { useState } from "react";
import { Clock3, Headphones, Mail, MessageCircle, Send } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import Reveal, { SectionHeader } from "../site/Reveal";
import { CONTACT, whatsappLink } from "../../lib/site";
import { TelegramIcon } from "../site/icons";

const EMPTY = { name: "", email: "", inquiry: "", message: "" };
const INQUIRIES = ["formInquiryGeneral", "formInquirySupport", "formInquiryReseller", "formInquiryPartner", "formInquiryOther"];

export function validateContact(v) {
  const e = {};
  if (!v.name.trim()) e.name = "formErrName";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "formErrEmail";
  if (!v.inquiry) e.inquiry = "formErrInquiry";
  if (v.message.trim().length < 10) e.message = "formErrMessage";
  return e;
}

/**
 * "Let's Talk": contact details plus a form that opens WhatsApp with the
 * message prefilled (the same channel the team already answers). Reseller
 * applications keep their own form in the Reseller section.
 */
export default function Contact() {
  const { langValue: t } = useLanguage();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    setErrors((x) => ({ ...x, [key]: undefined }));
    setSent(false);
  };

  const submit = (e) => {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`contact-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    const text = [
      `${t.formName}: ${values.name.trim()}`,
      `${t.formEmail}: ${values.email.trim()}`,
      `${t.formInquiry}: ${t[values.inquiry]}`,
      "",
      values.message.trim(),
    ].join("\n");
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const details = [
    { icon: MessageCircle, label: t.contactWhatsapp, value: `${CONTACT.whatsappHandle} · ${CONTACT.whatsappDisplay}`, href: whatsappLink(t.waGreeting), external: true, tone: "text-whatsapp bg-whatsapp/15" },
    { icon: Mail, label: t.contactEmailLabel, value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: TelegramIcon, label: t.contactTelegram, value: CONTACT.telegramLabel, href: CONTACT.telegramUrl, external: true, tone: "text-electric bg-electric/10" },
    { icon: Headphones, label: t.contactSupportLabel, value: t.contactSupportValue },
    { icon: Clock3, label: t.contactResponseLabel, value: t.contactResponseValue },
  ];

  const field = (key) => ({
    id: `contact-${key}`,
    value: values[key],
    onChange: set(key),
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `contact-${key}-error` : undefined,
  });
  const err = (key) =>
    errors[key] && (
      <p id={`contact-${key}-error`} className="mt-1.5 text-sm text-danger">
        {t[errors[key]]}
      </p>
    );

  return (
    <section id="contact" className="section border-t border-line/60">
      <div className="container-site">
        <SectionHeader eyebrow={t.contactEyebrow} title={t.contactHeading} subtitle={t.contactSub} />
        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          <Reveal className="space-y-3 lg:col-span-2">
            {details.map((d) => {
              const body = (
                <>
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${d.tone ?? "bg-electric/10 text-electric"}`}>
                    <d.icon size={20} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-muted">{d.label}</span>
                    <span className="block truncate font-semibold text-fg" dir="ltr">{d.value}</span>
                  </span>
                </>
              );
              return d.href ? (
                <a
                  key={d.label}
                  href={d.href}
                  {...(d.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="card card-hover flex items-center gap-4 p-4"
                >
                  {body}
                </a>
              ) : (
                <div key={d.label} className="card flex items-center gap-4 p-4">
                  {body}
                </div>
              );
            })}
          </Reveal>

          <Reveal delay={100} className="lg:col-span-3">
            <form onSubmit={submit} noValidate className="card p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="label">{t.formName}</label>
                  <input {...field("name")} className="input" autoComplete="name" />
                  {err("name")}
                </div>
                <div>
                  <label htmlFor="contact-email" className="label">{t.formEmail}</label>
                  <input {...field("email")} type="email" className="input" autoComplete="email" dir="ltr" />
                  {err("email")}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="contact-inquiry" className="label">{t.formInquiry}</label>
                  <select {...field("inquiry")} className="input">
                    <option value="">{t.formInquirySelect}</option>
                    {INQUIRIES.map((k) => (
                      <option key={k} value={k}>{t[k]}</option>
                    ))}
                  </select>
                  {err("inquiry")}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className="label">{t.formMessage}</label>
                  <textarea {...field("message")} rows={5} className="input resize-y" maxLength={1500} />
                  {err("message")}
                </div>
              </div>
              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-subtle">
                  {t.formNote}{" "}
                  <a href={`mailto:${CONTACT.email}`} className="font-semibold text-electric hover:underline" dir="ltr">{CONTACT.email}</a>
                </p>
                <button type="submit" className="btn-whatsapp shrink-0 px-6 py-3.5">
                  <Send size={18} className="rtl:-scale-x-100" aria-hidden="true" />
                  {t.formSend}
                </button>
              </div>
              {sent && (
                <p role="status" className="mt-4 rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-sm font-medium text-success">
                  {t.formOpened}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
