import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { portalApi } from '../../lib/portalApi';
import { FormField, Notice, PortalHeader } from '../site/ui';

/** Sets or changes the parental PIN (PUT /lock/addParentPin { pin, currentPin }). */
export default function ParentPin() {
  const { langValue: t } = useLanguage();
  const [current, setCurrent] = useState('');
  const [pin, setPin] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState('');

  const digits = (v) => v.replace(/\D/g, '').slice(0, 8);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setDone('');
    if (!/^\d{4,8}$/.test(pin)) return setError(t.portalPinRule);
    setBusy(true);
    const res = await portalApi.setParentPin(pin, current);
    setBusy(false);
    if (res.ok) {
      setDone(t.portalPinSaved);
      setPin('');
      setCurrent('');
    } else {
      setError(res.message || t.portalActionError);
    }
  };

  return (
    <>
      <PortalHeader title={t.parentPinTitle} description={t.resetParentPIN} />
      <form onSubmit={submit} noValidate className="card max-w-xl space-y-5 p-6 sm:p-8">
        <Notice>{error}</Notice>
        <Notice tone="success">{done}</Notice>
        <FormField label={t.portalCurrentPin} hint={t.portalCurrentPinHint}>
          {(f) => <input {...f} type="password" inputMode="numeric" className="input tracking-[0.4em]" value={current} onChange={(e) => setCurrent(digits(e.target.value))} autoComplete="off" />}
        </FormField>
        <FormField label={t.newParentPin} hint={t.portalPinRule}>
          {(f) => <input {...f} type="password" inputMode="numeric" className="input tracking-[0.4em]" value={pin} onChange={(e) => setPin(digits(e.target.value))} autoComplete="off" />}
        </FormField>
        <p className="text-sm text-muted">
          <span className="font-semibold text-warning">{t.noteThree}:</span> {t.noteDescThree}
        </p>
        <button type="submit" className="btn-primary" disabled={busy}>
          <ShieldCheck size={17} aria-hidden="true" /> {busy ? t.Saving : t.Save}
        </button>
      </form>
    </>
  );
}
