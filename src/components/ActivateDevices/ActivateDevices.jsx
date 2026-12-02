import { createContext, useContext, useEffect, useState } from 'react';
import { CardElement, Elements, useElements, useStripe } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { toast } from 'react-toastify';
import { CreditCard, Lock, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { getJson } from '../../lib/site';

let stripeLoad = null;
/** Loads Stripe once, only when the payment page is opened. Resolves to null when payments are not configured. */
const loadStripeOnce = () => {
  if (!stripeLoad) {
    stripeLoad = getJson('/apiKey/getPublishableKey').then((res) => (res.ok && res.data?.key ? loadStripe(res.data.key) : null));
  }
  return stripeLoad;
};

export function StripeGate({ children }) {
  const [state, setState] = useState({ ready: false, stripe: null });
  useEffect(() => {
    let alive = true;
    loadStripeOnce().then((stripe) => alive && setState({ ready: true, stripe }));
    return () => {
      alive = false;
    };
  }, []);
  return (
    <Elements stripe={state.stripe} key={state.stripe ? 'stripe' : 'none'}>
      <StripeStatus.Provider value={state}>{children}</StripeStatus.Provider>
    </Elements>
  );
}

const StripeStatus = createContext({ ready: false, stripe: null });
import { portalRequest } from '../../lib/portalApi';
import { FormField, Notice, PortalHeader } from '../site/ui';
import EasyKashPanel from './EasyKashPanel';

const formatMac = (value) =>
  (value.replace(/[^a-zA-Z0-9]/g, '').slice(0, 12).match(/.{1,2}/g)?.join(':') || '');

const cssColor = (name, fallback) => {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v ? `rgb(${v.split(/\s+/).join(',')})` : fallback;
};

/**
 * Pay for one year of SERVO Player on a device (Stripe card payment).
 * 1. POST /subscription/pay  -> PaymentIntent for the device (amount set by the server)
 * 2. Stripe confirms the card payment
 * 3. POST /subscription/start with the PaymentIntent id (verified by the server)
 */
export default function ActivateDevices() {
  const stripe = useStripe();
  const elements = useElements();
  const payments = useContext(StripeStatus);
  const { langValue: t } = useLanguage();
  const [price, setPrice] = useState(null);
  const [priceError, setPriceError] = useState(false);
  const [mac, setMac] = useState(() => localStorage.getItem('macAddress') || '');
  const [macError, setMacError] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState('');
  const [method, setMethod] = useState('card');
  const [cash, setCash] = useState({ available: false, priceEgp: null });

  // Cash (EasyKash) is offered only when the server has it set up and an EGP price exists.
  useEffect(() => {
    Promise.all([getJson('/payments/easykash/config'), getJson('/price/get')]).then(([cfg, pr]) => {
      const priceEgp = Number(pr.data?.subscriptionPrice?.priceEgp);
      const available = Boolean(cfg.ok && cfg.data?.available && priceEgp > 0);
      setCash({ available, priceEgp: available ? priceEgp : null });
    });
  }, []);

  useEffect(() => {
    getJson('/price/get').then((res) => {
      const p = Number(res.data?.subscriptionPrice?.price);
      if (res.ok && p > 0) setPrice(p);
      else setPriceError(true);
    });
  }, []);

  const pay = async (e) => {
    e.preventDefault();
    setError('');
    setDone('');
    if (!/^([0-9a-z]{2}:){5}[0-9a-z]{2}$/i.test(mac)) {
      setMacError(t.portalMacInvalid);
      return;
    }
    if (!stripe || !elements) return;
    setBusy(true);

    const intent = await portalRequest('/subscription/pay', { method: 'POST', body: { macAddress: mac } });
    if (!intent.ok || !intent.data?.clientSecret) {
      setBusy(false);
      setError(intent.message || t.portalActionError);
      return;
    }

    const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(intent.data.clientSecret, {
      payment_method: { card: elements.getElement(CardElement), billing_details: { name: mac } },
    });
    if (stripeError || paymentIntent?.status !== 'succeeded') {
      setBusy(false);
      setError(stripeError?.message || t.portalActionError);
      return;
    }

    const start = await portalRequest('/subscription/start', { method: 'POST', body: { paymentIntentId: paymentIntent.id } });
    setBusy(false);
    if (start.ok) {
      setDone(start.message);
      toast.success(start.message);
      elements.getElement(CardElement)?.clear();
    } else {
      // The card was charged; keep the reference so support can match the payment.
      setError(`${start.message || t.portalActionError} (${paymentIntent.id})`);
    }
  };

  const priceLabel = price !== null ? new Intl.NumberFormat(undefined, { style: 'currency', currency: 'EUR' }).format(price) : '…';

  return (
    <>
      <PortalHeader title={t.ActivateDevice} />
      {cash.available && (
        <div className="mb-5 inline-flex rounded-xl border border-line bg-card p-1" role="tablist" aria-label={t.PaymentMethod}>
          {[['card', t.payCard], ['cash', t.payCash]].map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={method === value}
              onClick={() => setMethod(value)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${method === value ? 'bg-gradient-brand text-white' : 'text-muted hover:text-fg'}`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      {method === 'cash' && cash.available ? (
        <EasyKashPanel priceEgp={cash.priceEgp} />
      ) : (
      <div className="grid gap-6 xl:grid-cols-5">
        <div className="card relative overflow-hidden p-6 xl:col-span-2">
          <div className="pointer-events-none absolute -end-16 -top-16 h-48 w-48 rounded-full bg-electric/20 blur-3xl" aria-hidden="true" />
          <p className="text-sm font-semibold uppercase tracking-wider text-electric">{t.Price}</p>
          <p className="mt-2 font-display text-4xl font-extrabold text-fg">{priceError ? '—' : priceLabel}</p>
          <p className="mt-1 text-sm text-muted">{t.portalPlanLine}</p>
          <ul className="mt-6 space-y-2 text-sm text-muted">
            <li className="flex items-center gap-2"><ShieldCheck size={16} className="text-success" aria-hidden="true" /> Stripe</li>
            <li className="flex items-center gap-2"><Lock size={16} className="text-success" aria-hidden="true" /> 3-D Secure</li>
          </ul>
          <p className="mt-6 text-xs text-subtle">
            <span className="font-semibold text-warning">{t.noteOne}:</span> {t.noteDesc}
          </p>
        </div>

        <form onSubmit={pay} noValidate className="card space-y-5 p-6 sm:p-8 xl:col-span-3">
          {(priceError || (payments.ready && !payments.stripe)) && <Notice>{t.portalPriceMissing}</Notice>}
          <Notice>{error}</Notice>
          <Notice tone="success">{done}</Notice>
          <FormField label={t.macAddressLabel || 'MAC address'} error={macError}>
            {(f) => (
              <input
                {...f}
                className="input font-mono"
                dir="ltr"
                value={mac}
                onChange={(e) => { setMac(formatMac(e.target.value)); setMacError(''); }}
                placeholder="00:1A:2B:3C:4D:5E"
                autoComplete="off"
              />
            )}
          </FormField>
          <div>
            <p className="label flex items-center gap-2"><CreditCard size={16} aria-hidden="true" /> {t.PaymentMethod}</p>
            <div className="input py-3.5">
              <CardElement
                options={{
                  hidePostalCode: true,
                  style: {
                    base: { fontSize: '16px', color: cssColor('--fg', '#f5f7f9'), '::placeholder': { color: cssColor('--subtle', '#6d7b8f') } },
                    invalid: { color: cssColor('--danger', '#f14d4c') },
                  },
                }}
              />
            </div>
          </div>
          <button type="submit" className="btn-primary w-full py-3.5" disabled={busy || !stripe || priceError || price === null}>
            <Lock size={17} aria-hidden="true" />
            {busy ? t.Saving : `${t.ActivateDevice} · ${priceLabel}`}
          </button>
        </form>
      </div>
      )}
    </>
  );
}
