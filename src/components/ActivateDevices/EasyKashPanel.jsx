import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Clock3, Copy, Check, RotateCw, Store, TriangleAlert, Wallet } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { portalRequest } from '../../lib/portalApi';
import { fill } from '../../lib/site';
import { FormField, Notice } from '../site/ui';

const egp = (amount) => {
  try {
    return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'EGP', maximumFractionDigits: 2 }).format(amount);
  } catch {
    return `${amount} EGP`;
  }
};
const when = (value) => (value ? new Date(value).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) : '—');

function StatusPill({ status, t }) {
  const map = {
    pending: ['border-warning/40 bg-warning/10 text-warning', Clock3, t.ekPending],
    paid: ['border-success/40 bg-success/10 text-success', CheckCircle2, t.ekPaidShort],
    expired: ['border-line bg-surface-2 text-muted', Clock3, t.ekExpiredShort],
    failed: ['border-danger/40 bg-danger/10 text-danger', TriangleAlert, t.ekFailed],
    review: ['border-warning/40 bg-warning/10 text-warning', TriangleAlert, t.ekReviewShort],
  };
  const [cls, Icon, label] = map[status] || map.pending;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${cls}`}>
      <Icon size={13} aria-hidden="true" /> {label}
    </span>
  );
}

/**
 * Cash payment through EasyKash (Fawry / Aman). The backend sets the price,
 * creates the voucher and activates the subscription only when EasyKash
 * confirms the payment; this screen just shows the reference and the status.
 */
export default function EasyKashPanel({ priceEgp }) {
  const { langValue: t } = useLanguage();
  const [payer, setPayer] = useState({ payerName: '', payerEmail: '', payerMobile: '' });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [checking, setChecking] = useState(false);
  const [payment, setPayment] = useState(null);
  const [history, setHistory] = useState([]);
  const [copied, setCopied] = useState(false);

  const loadHistory = useCallback(async () => {
    const res = await portalRequest('/user/payments/easykash');
    if (!res.ok) return;
    const list = res.data?.payments ?? [];
    setHistory(list);
    // Show the newest open or just-paid payment again after a reload.
    setPayment((current) => current || list.find((p) => p.status === 'pending' || p.status === 'review') || null);
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const refresh = useCallback(async (id) => {
    if (!id) return;
    setChecking(true);
    const res = await portalRequest(`/user/payments/easykash/${id}`);
    setChecking(false);
    if (res.ok && res.data?.payment) {
      setPayment(res.data.payment);
      if (res.data.payment.status !== 'pending') loadHistory();
    }
  }, [loadHistory]);

  // While waiting, check every 30 seconds (only when the tab is visible).
  useEffect(() => {
    if (payment?.status !== 'pending') return;
    const timer = setInterval(() => document.visibilityState === 'visible' && refresh(payment._id), 30000);
    return () => clearInterval(timer);
  }, [payment, refresh]);

  const set = (key) => (e) => {
    setPayer((p) => ({ ...p, [key]: e.target.value }));
    setErrors((x) => ({ ...x, [key]: undefined }));
  };

  const create = async (e) => {
    e.preventDefault();
    setError('');
    const found = {};
    if (payer.payerName.trim().length < 2) found.payerName = t.ekName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(payer.payerEmail.trim())) found.payerEmail = t.ekEmail;
    if (!/^(\+20|0020|20)?0?1[0125]\d{8}$/.test(payer.payerMobile.replace(/[\s-]/g, ''))) found.payerMobile = t.ekMobileHint;
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    const res = await portalRequest('/user/payments/easykash', { method: 'POST', body: payer });
    setBusy(false);
    if (!res.ok) {
      const f = res.data?.fields;
      if (f) setErrors({ payerName: f.name, payerEmail: f.email, payerMobile: f.mobile });
      setError(res.message || t.portalActionError);
      return;
    }
    setPayment(res.data.payment);
    loadHistory();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(payment.voucher);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // The reference stays visible and selectable.
    }
  };

  const provider = payment?.provider || 'Fawry / Aman';
  const showInstructions = payment && ['pending', 'paid', 'review', 'expired'].includes(payment.status);

  return (
    <div className="grid gap-6 xl:grid-cols-5">
      <div className="card relative overflow-hidden p-6 xl:col-span-2">
        <div className="pointer-events-none absolute -end-16 -top-16 h-48 w-48 rounded-full bg-success/15 blur-3xl" aria-hidden="true" />
        <p className="text-sm font-semibold uppercase tracking-wider text-electric">{t.Price}</p>
        <p className="mt-2 font-display text-4xl font-extrabold text-fg">{egp(priceEgp)}</p>
        <p className="mt-1 text-sm text-muted">{t.portalPlanLine}</p>
        <p className="mt-5 flex items-start gap-2 text-sm text-muted">
          <Wallet size={16} className="mt-0.5 shrink-0 text-success" aria-hidden="true" /> {t.ekIntro}
        </p>
        <p className="mt-4 text-xs text-subtle">EasyKash · Fawry · Aman</p>
      </div>

      <div className="card p-6 sm:p-8 xl:col-span-3">
        {showInstructions ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-display text-lg font-bold text-fg">{t.ekReference}</p>
              <StatusPill status={payment.status} t={t} />
            </div>
            {payment.status === 'paid' && <Notice tone="success">{fill(t.ekPaid, { date: payment.endDate || '' })}</Notice>}
            {payment.status === 'review' && <Notice tone="success">{t.ekReview}</Notice>}
            {payment.status === 'expired' && <Notice>{t.ekExpired}</Notice>}

            <div className="rounded-2xl border border-electric/30 bg-electric/5 p-5 text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">{t.ekReference}</p>
              <p className="mt-1 select-all font-mono text-3xl font-bold tracking-[0.15em] text-fg sm:text-4xl" dir="ltr">{payment.voucher}</p>
              <button type="button" onClick={copy} className="btn-secondary btn-sm mt-3">
                {copied ? <Check size={15} className="text-success" aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                {copied ? t.ekCopied : t.ekCopy}
              </button>
            </div>

            <dl className="grid gap-3 sm:grid-cols-3">
              {[
                [t.ekPayAt, provider],
                [t.ekAmount, egp(payment.amount)],
                [t.ekExpires, when(payment.expiresAt)],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl border border-line bg-surface-2/50 px-4 py-3">
                  <dt className="text-xs text-muted">{label}</dt>
                  <dd className="mt-0.5 font-semibold text-fg">{value}</dd>
                </div>
              ))}
            </dl>

            {payment.status === 'pending' && (
              <ol className="space-y-2 text-sm text-muted">
                {[fill(t.ekStep1, { provider }), t.ekStep2, t.ekStep3].map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-brand text-xs font-bold text-white">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            )}

            <div className="flex flex-wrap gap-2">
              {payment.status === 'pending' && (
                <button type="button" onClick={() => refresh(payment._id)} disabled={checking} className="btn-primary btn-sm">
                  <RotateCw size={15} className={checking ? 'animate-spin' : ''} aria-hidden="true" /> {t.ekRefresh}
                </button>
              )}
              {(payment.status === 'expired' || payment.status === 'paid') && (
                <button type="button" onClick={() => setPayment(null)} className="btn-secondary btn-sm">
                  <Store size={15} aria-hidden="true" /> {t.ekNew}
                </button>
              )}
            </div>
          </div>
        ) : (
          <form onSubmit={create} noValidate className="space-y-5">
            <Notice>{error}</Notice>
            <FormField label={t.ekName} error={errors.payerName && t.ekName}>
              {(f) => <input {...f} className="input" value={payer.payerName} onChange={set('payerName')} autoComplete="name" maxLength={60} />}
            </FormField>
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label={t.ekEmail} error={errors.payerEmail && t.ekEmail}>
                {(f) => <input {...f} type="email" dir="ltr" className="input" value={payer.payerEmail} onChange={set('payerEmail')} autoComplete="email" />}
              </FormField>
              <FormField label={t.ekMobile} hint={t.ekMobileHint} error={errors.payerMobile && t.ekMobileHint}>
                {(f) => <input {...f} type="tel" dir="ltr" inputMode="tel" className="input" value={payer.payerMobile} onChange={set('payerMobile')} autoComplete="tel" placeholder="01012345678" />}
              </FormField>
            </div>
            <button type="submit" className="btn-primary w-full py-3.5" disabled={busy}>
              <Wallet size={17} aria-hidden="true" /> {busy ? t.ekCreating : `${t.ekCreate} · ${egp(priceEgp)}`}
            </button>
          </form>
        )}

        {history.length > 0 && (
          <div className="mt-8 border-t border-line pt-5">
            <p className="text-sm font-semibold text-fg">{t.ekHistory}</p>
            <ul className="mt-3 divide-y divide-line">
              {history.slice(0, 6).map((p) => (
                <li key={p._id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
                  <span className="text-muted">{when(p.createdAt)}</span>
                  <span className="font-mono text-fg" dir="ltr">{p.voucher || '—'}</span>
                  <span className="font-semibold text-fg">{egp(p.amount)}</span>
                  <StatusPill status={p.status} t={t} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
