import { useState } from 'react';
import { Repeat } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { portalApi } from '../../lib/portalApi';
import { FormField, Notice, PortalHeader } from '../site/ui';

const formatMac = (value) =>
  (value.replace(/[^a-zA-Z0-9]/g, '').slice(0, 12).match(/.{1,2}/g)?.join(':') || '');

/**
 * Moves this account's playlists and subscription to another device
 * (POST /user/switch on the SERVO API; it used to post to a different host).
 */
export default function SwitchMac() {
  const { langValue: t } = useLanguage();
  const [mac, setMac] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setDone('');
    if (!/^([0-9a-z]{2}:){5}[0-9a-z]{2}$/i.test(mac)) return setError(t.portalMacInvalid);
    setBusy(true);
    const res = await portalApi.switchMac(mac);
    setBusy(false);
    if (res.ok) {
      setDone(res.message || t.portalSwitchDone);
      setMac('');
    } else {
      setError(res.message || t.portalActionError);
    }
  };

  return (
    <>
      <PortalHeader title={t.SwitchDevice} description={t.transferMacAddress} />
      <form onSubmit={submit} noValidate className="card max-w-xl space-y-5 p-6 sm:p-8">
        <Notice>{error}</Notice>
        <Notice tone="success">{done}</Notice>
        <FormField label={t.newMacAddress} hint="00:1A:2B:3C:4D:5E">
          {(f) => <input {...f} className="input font-mono" dir="ltr" value={mac} onChange={(e) => setMac(formatMac(e.target.value))} autoComplete="off" />}
        </FormField>
        <p className="text-sm text-muted">
          <span className="font-semibold text-warning">{t.noteTwo}:</span> {t.noteDescTwo}
        </p>
        <button type="submit" className="btn-primary" disabled={busy}>
          <Repeat size={17} aria-hidden="true" /> {busy ? t.Saving : t.Save}
        </button>
      </form>
    </>
  );
}
