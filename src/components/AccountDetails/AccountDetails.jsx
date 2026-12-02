import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck2, CalendarX2, CircleDot, Cpu, RotateCw } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { portalApi } from '../../lib/portalApi';
import { Notice, PortalHeader } from '../site/ui';

/** Device and subscription status (GET /user/userInfo). */
export default function AccountDetails() {
  const { langValue: t } = useLanguage();
  const [state, setState] = useState({ loading: true, error: '', data: null });

  const load = async () => {
    setState((s) => ({ ...s, loading: true, error: '' }));
    const res = await portalApi.userInfo();
    setState({ loading: false, error: res.ok ? '' : res.message || t.portalLoadError, data: res.ok ? res.data : null });
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const d = state.data;
  const rows = d
    ? [
        { icon: Cpu, label: t.portalDevice, value: d.macAddress, mono: true },
        { icon: CircleDot, label: t.Status, value: d.isSubscribed ? t.portalActive : '—', tone: d.isSubscribed ? 'text-success' : 'text-muted' },
        { icon: CalendarCheck2, label: t.CreationDate, value: d.startDate || '—' },
        { icon: CalendarX2, label: t.ExpirationDate, value: d.endDate || '—' },
      ]
    : [];

  return (
    <>
      <PortalHeader title={t.AccountDetailsTitle || t.AccountDetails} />
      {state.loading ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {[0, 1, 2, 3].map((i) => <div key={i} className="card h-24 animate-pulse" />)}
        </div>
      ) : state.error ? (
        <div className="card max-w-xl p-6">
          <Notice>{state.error}</Notice>
          <button type="button" onClick={load} className="btn-secondary btn-sm mt-4"><RotateCw size={16} aria-hidden="true" /> {t.portalRetry}</button>
        </div>
      ) : (
        <>
          <dl className="grid gap-4 sm:grid-cols-2">
            {rows.map((r) => (
              <div key={r.label} className="card flex items-center gap-4 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-electric/10 text-electric">
                  <r.icon size={20} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <dt className="text-sm text-muted">{r.label}</dt>
                  <dd className={`truncate text-lg font-semibold ${r.tone ?? 'text-fg'} ${r.mono ? 'font-mono' : ''}`} dir={r.mono ? 'ltr' : undefined}>{r.value}</dd>
                </div>
              </div>
            ))}
          </dl>
          {!d?.isSubscribed && (
            <Link to="/manageplaylist/activatedevices" className="btn-primary mt-6">{t.ActivateDevice}</Link>
          )}
        </>
      )}
    </>
  );
}
