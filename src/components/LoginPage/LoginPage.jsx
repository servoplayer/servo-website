import { useEffect, useRef, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { KeyRound, LogIn, Tv } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { portalRequest } from "../../lib/portalApi";
import { FormField, Notice } from "../site/ui";
import shotHome from "../../assets/Image/shot-home.webp";

/**
 * Customer sign-in with the MAC address and device key shown on the TV
 * (POST /user/login). The TV's QR code opens /login?macAddress=…&deviceKey=…,
 * which signs in automatically.
 */
export default function LoginPage() {
  const { langValue: t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const [mac, setMac] = useState(query.get("macAddress") ?? "");
  const [key, setKey] = useState(query.get("deviceKey") ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const autoTried = useRef(false);

  const signIn = async (macAddress, deviceKey) => {
    setError("");
    if (!macAddress.trim() || !deviceKey.trim()) {
      setError(t.loginFailedMessage);
      return;
    }
    setBusy(true);
    const res = await portalRequest("/user/login", { method: "POST", auth: false, body: { macAddress: macAddress.trim(), deviceKey: deviceKey.trim() } });
    setBusy(false);
    if (res.ok && res.data?.token) {
      localStorage.setItem("authToken", res.data.token);
      localStorage.setItem("macAddress", macAddress.trim());
      navigate("/manageplaylist", { replace: true });
    } else {
      setError(res.message || t.loginFailedMessage);
    }
  };

  useEffect(() => {
    const qMac = query.get("macAddress");
    const qKey = query.get("deviceKey");
    if (qMac && qKey && !autoTried.current) {
      autoTried.current = true;
      signIn(qMac, qKey);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (localStorage.getItem("authToken") && !query.get("macAddress")) return <Navigate to="/manageplaylist" replace />;

  return (
    <section className="relative overflow-hidden pb-20 pt-28 lg:pt-36">
      <div className="bg-ambient pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-site relative grid items-center gap-12 lg:grid-cols-2">
        <div className="mx-auto w-full max-w-md lg:mx-0">
          <span className="eyebrow"><Tv size={13} aria-hidden="true" /> {t.navActivate}</span>
          <h1 className="h-section mt-4">{t.portalSignInTitle}</h1>
          <p className="lead mt-3">{t.portalSignInText}</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              signIn(mac, key);
            }}
            noValidate
            className="card mt-8 space-y-5 p-6 sm:p-8"
          >
            <Notice>{error}</Notice>
            <FormField label={t.macAddressLabel}>
              {(f) => <input {...f} className="input font-mono" dir="ltr" value={mac} onChange={(e) => setMac(e.target.value)} placeholder={t.macAddressPlaceholder} autoComplete="username" />}
            </FormField>
            <FormField label={t.deviceKeyLabel}>
              {(f) => <input {...f} type="password" className="input font-mono" dir="ltr" value={key} onChange={(e) => setKey(e.target.value)} placeholder={t.deviceKeyPlaceholder} autoComplete="current-password" />}
            </FormField>
            <button type="submit" className="btn-primary w-full py-3.5" disabled={busy}>
              <LogIn size={18} className="rtl:-scale-x-100" aria-hidden="true" />
              {busy ? "…" : t.Login}
            </button>
            <p className="flex items-start gap-2 text-sm text-subtle">
              <KeyRound size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              {t.loginInfoText}
            </p>
          </form>
        </div>
        <div className="hidden lg:block">
          <div className="rounded-[1.6rem] border border-line-strong/70 bg-gradient-to-b from-surface-2 to-card p-2.5 shadow-[0_40px_120px_-40px_rgb(var(--electric)/0.55)]">
            <img src={shotHome} alt={t.heroShotAlt} className="aspect-video w-full rounded-[1.1rem] object-cover" loading="lazy" />
          </div>
          <p className="mt-4 text-center text-sm text-muted">{t.portalSignInText}</p>
        </div>
      </div>
    </section>
  );
}
