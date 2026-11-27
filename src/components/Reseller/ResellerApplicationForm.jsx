import { useMemo, useRef, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { useLanguage } from "../../contexts/LanguageContext";
import { countryOptions } from "./countries";
import { newIdempotencyKey, submitApplication } from "./submitApplication";

// Same rules as the backend (servo-backend/src/modules/resellerApplication/validate.js).
const EMAIL_RE =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/;
const PHONE_RE = /^\+?[0-9 ().-]+$/;
const CUSTOMER_RANGES = ["1-50", "51-200", "201-1000", "1000+"];
const FIELDS = ["fullName", "email", "phone", "country", "company", "expectedCustomers", "message"];
const EMPTY = { fullName: "", email: "", phone: "", country: "", company: "", expectedCustomers: "", message: "" };

function validateField(name, raw) {
  const value = raw.trim();
  switch (name) {
    case "fullName":
      if (!value) return "required";
      if (value.length < 2) return "tooShort";
      if (value.length > 100) return "tooLong";
      if (!/\p{L}/u.test(value) || /https?:\/\/|www\./i.test(value)) return "invalid";
      return null;
    case "email":
      if (!value) return "required";
      if (value.length > 254) return "tooLong";
      if (!EMAIL_RE.test(value) || value.includes("..")) return "invalid";
      return null;
    case "phone": {
      if (!value) return "required";
      const digits = value.replace(/\D/g, "");
      if (!PHONE_RE.test(value) || digits.length < 7 || digits.length > 15) return "invalid";
      return null;
    }
    case "country":
      return value ? null : "required";
    case "company":
      return value.length > 120 ? "tooLong" : null;
    case "message":
      if (!value) return "required";
      if (value.length < 10) return "tooShort";
      if (value.length > 2000) return "tooLong";
      return null;
    default:
      return null;
  }
}

function validateAll(values) {
  const errors = {};
  for (const name of FIELDS) {
    const code = validateField(name, values[name]);
    if (code) errors[name] = code;
  }
  return errors;
}

// border-solid: index.css sets `input { border: none }` globally.
const inputBase =
  "block w-full rounded-lg border border-solid bg-[#0a0e1a] px-4 py-3 text-base 2xl:text-lg text-white placeholder-white/35 " +
  "transition-colors focus:outline-none focus:ring-2 focus:ring-[#1CF1FF]/40 focus:border-[#1CF1FF] [color-scheme:dark]";

export default function ResellerApplicationForm() {
  const { langValue: t, selectedLanguage } = useLanguage();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false); // a submit was attempted: validate live from now on
  const [state, setState] = useState("idle"); // idle | submitting | success
  const [bannerError, setBannerError] = useState(null);
  const [reference, setReference] = useState(null);
  const [applicantName, setApplicantName] = useState("");
  const inFlight = useRef(false);
  const idempotencyKey = useRef(null); // one per application, reused when the visitor retries
  const honeypot = useRef(null);
  const successHeading = useRef(null);

  const countries = useMemo(() => countryOptions(selectedLanguage), [selectedLanguage]);

  // "201 – 1,000" / "201 – 1.000", with Latin digits in every language.
  const rangeLabel = (range) => {
    const format = (n) => Number(n).toLocaleString(`${selectedLanguage}-u-nu-latn`);
    if (range.endsWith("+")) return (t.resellerCustomersMore || "").replace("{n}", format(range.slice(0, -1)));
    const [from, to] = range.split("-");
    return `${format(from)} – ${format(to)}`;
  };

  const errorText = (name, code) => {
    if (!code) return null;
    if (code === "required") return name === "country" ? t.resellerErrCountry : t.resellerErrRequired;
    if (code === "tooLong") return t.resellerErrTooLong;
    if (name === "fullName") return t.resellerErrName;
    if (name === "email") return t.resellerErrEmail;
    if (name === "phone") return t.resellerErrPhone;
    if (name === "message") return t.resellerErrMessage;
    return t.resellerErrInvalid;
  };

  const onChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (submitted || errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const onBlur = (event) => {
    const { name, value } = event.target;
    if (value.trim()) setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const focusFirstError = (errs) => {
    const first = FIELDS.find((name) => errs[name]);
    if (first) document.getElementById(`ra-${first}`)?.focus();
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (inFlight.current) return; // double click / Enter pressed twice

    setSubmitted(true);
    setBannerError(null);
    const errs = validateAll(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      focusFirstError(errs);
      return;
    }

    inFlight.current = true;
    setState("submitting");
    if (!idempotencyKey.current) idempotencyKey.current = newIdempotencyKey();

    const result = await submitApplication({
      ...Object.fromEntries(FIELDS.map((name) => [name, values[name].trim()])),
      language: selectedLanguage,
      idempotencyKey: idempotencyKey.current,
      website: honeypot.current?.value || "",
    });

    inFlight.current = false;
    if (result.ok) {
      setApplicantName(values.fullName.trim().split(/\s+/)[0]);
      setReference(result.reference || null);
      setState("success");
      setValues(EMPTY);
      setErrors({});
      setSubmitted(false);
      idempotencyKey.current = null;
      setTimeout(() => successHeading.current?.focus(), 0);
      return;
    }

    // Failure: keep everything the visitor typed.
    setState("idle");
    if (result.kind === "validation") {
      setErrors(result.fieldErrors);
      setBannerError(t.resellerErrorValidation);
      focusFirstError(result.fieldErrors);
    } else if (result.kind === "rateLimited") {
      setBannerError(t.resellerErrorRateLimited);
    } else if (result.kind === "timeout") {
      setBannerError(t.resellerErrorTimeout);
    } else if (result.kind === "network") {
      setBannerError(t.resellerErrorNetwork);
    } else {
      setBannerError(t.resellerErrorServer);
    }
  };

  const startAnother = () => {
    setState("idle");
    setReference(null);
    setBannerError(null);
    setTimeout(() => document.getElementById("ra-fullName")?.focus(), 0);
  };

  if (state === "success") {
    return (
      <div className="flex flex-col items-start py-6 sm:py-10" role="status">
        <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#1CF1FF]/10 text-[#1CF1FF]">
          <i className="ri-check-line text-3xl" aria-hidden="true"></i>
        </span>
        <h3 ref={successHeading} tabIndex={-1} className="text-2xl 2xl:text-3xl font-bold text-white focus:outline-none">
          {t.resellerSuccessTitle}
        </h3>
        <p className="mt-3 max-w-md text-white/75 leading-relaxed 2xl:text-lg">
          {(t.resellerSuccessText || "").replace("{name}", applicantName)}
        </p>
        {reference && (
          <p className="mt-4 text-sm text-white/60">
            {t.resellerSuccessReference}: <span className="font-semibold text-white" dir="ltr">{reference}</span>
          </p>
        )}
        <button
          type="button"
          onClick={startAnother}
          className="mt-8 rounded-lg border border-white/20 px-5 py-3 font-semibold text-white transition-colors hover:border-[#1CF1FF] hover:text-[#1CF1FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1CF1FF]"
        >
          {t.resellerSubmitAnother}
        </button>
      </div>
    );
  }

  const submitting = state === "submitting";

  const field = (name, label, control, { optional = false, hint, wide = false } = {}) => {
    const error = errorText(name, errors[name]);
    const describedBy = [hint ? `ra-${name}-hint` : null, error ? `ra-${name}-error` : null].filter(Boolean).join(" ");
    return (
      <div className={wide ? "sm:col-span-2" : ""}>
        <label htmlFor={`ra-${name}`} className="mb-2 block text-sm 2xl:text-base font-semibold text-white">
          {label}
          {optional ? (
            <span className="ms-1 font-normal text-white/50">({t.resellerOptional})</span>
          ) : (
            <span className="ms-0.5 text-[#1CF1FF]" aria-hidden="true">*</span>
          )}
        </label>
        {control({
          id: `ra-${name}`,
          name,
          value: values[name],
          onChange,
          onBlur,
          disabled: submitting,
          "aria-invalid": error ? "true" : undefined,
          "aria-describedby": describedBy || undefined,
          "aria-required": optional ? undefined : "true",
          className: `${inputBase} ${error ? "border-red-400" : "border-white/15 hover:border-white/30"} disabled:opacity-60`,
        })}
        {hint && !error && (
          <p id={`ra-${name}-hint`} className="mt-1.5 text-xs 2xl:text-sm text-white/50">
            {hint}
          </p>
        )}
        {error && (
          <p id={`ra-${name}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm text-red-300">
            <i className="ri-error-warning-line mt-0.5" aria-hidden="true"></i>
            <span>{error}</span>
          </p>
        )}
      </div>
    );
  };

  return (
    <form onSubmit={onSubmit} noValidate aria-busy={submitting} className="relative">
      <div className="mb-6">
        <h3 className="text-xl sm:text-2xl 2xl:text-3xl font-bold text-white">{t.resellerFormTitle}</h3>
        <p className="mt-1 text-sm 2xl:text-base text-white/55">{t.resellerFormRequiredNote}</p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {field("fullName", t.resellerFullName, (p) => (
          <input {...p} type="text" autoComplete="name" maxLength={100} placeholder={t.resellerFullNamePlaceholder} />
        ))}
        {field("email", t.resellerEmail, (p) => (
          <input {...p} type="email" dir="ltr" autoComplete="email" inputMode="email" maxLength={254} placeholder="you@company.com" />
        ))}
        {field(
          "phone",
          t.resellerPhone,
          (p) => <input {...p} type="tel" dir="ltr" autoComplete="tel" inputMode="tel" maxLength={24} placeholder="+971 50 123 4567" />,
          { hint: t.resellerPhoneHint }
        )}
        {field("country", t.resellerCountry, (p) => (
          <select {...p} autoComplete="country">
            <option value="">{t.resellerCountryPlaceholder}</option>
            {countries.map(({ code, name }) => (
              <option key={code} value={code}>
                {name}
              </option>
            ))}
          </select>
        ))}
        {field(
          "company",
          t.resellerCompany,
          (p) => <input {...p} type="text" autoComplete="organization" maxLength={120} placeholder={t.resellerCompanyPlaceholder} />,
          { optional: true }
        )}
        {field(
          "expectedCustomers",
          t.resellerCustomers,
          (p) => (
            <select {...p}>
              <option value="">{t.resellerCustomersPlaceholder}</option>
              {CUSTOMER_RANGES.map((range) => (
                <option key={range} value={range}>
                  {rangeLabel(range)}
                </option>
              ))}
            </select>
          ),
          { optional: true }
        )}
        {field(
          "message",
          t.resellerMessage,
          (p) => <textarea {...p} rows={5} maxLength={2000} placeholder={t.resellerMessagePlaceholder} className={`${p.className} resize-y min-h-[8rem]`} />,
          { wide: true }
        )}
      </div>

      {/* Honeypot: hidden from people and assistive tech; automated scripts fill it in. */}
      {/* Clipped in place (not moved off-screen): an offset would widen the page in RTL. */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="ra-website">Website</label>
        <input ref={honeypot} id="ra-website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      {bannerError && (
        <div role="alert" className="mt-6 flex items-start gap-3 rounded-lg border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm 2xl:text-base text-red-100">
          <i className="ri-error-warning-line mt-0.5 text-lg text-red-300" aria-hidden="true"></i>
          <span>{bannerError}</span>
        </div>
      )}

      <div className="mt-6 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs 2xl:text-sm text-white/50 sm:max-w-xs">
          {t.resellerPrivacyNote}{" "}
          <RouterLink to="/privacyPolicy" className="underline underline-offset-2 hover:text-[#1CF1FF]">
            {t.privacyPolicy}
          </RouterLink>
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-w-[13rem] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#0066CC] to-[#1CF1FF] px-7 py-3.5 text-base 2xl:text-lg font-bold text-white transition-shadow hover:shadow-lg hover:shadow-[#1CF1FF]/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f1424] disabled:cursor-wait disabled:opacity-70"
        >
          {submitting ? (
            <>
              <i className="ri-loader-4-line animate-spin text-lg" aria-hidden="true"></i>
              {t.resellerSubmitting}
            </>
          ) : (
            <>
              {t.resellerSubmit}
              <i className="ri-arrow-right-line rtl:rotate-180" aria-hidden="true"></i>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
