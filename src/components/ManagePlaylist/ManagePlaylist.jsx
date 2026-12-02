import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { ListVideo, Lock, Pencil, Plus, RotateCw, Search, ShieldCheck, Trash2 } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { portalApi } from "../../lib/portalApi";
import { Dialog, FormField, Notice, PortalHeader } from "../site/ui";

/**
 * The device's playlists. Playlists delivered by an activation code
 * (`managed`) come without a URL from the API and can only be activated here;
 * the reseller manages them.
 */
function ManagePlaylist() {
  const navigate = useNavigate();
  const { langValue: t } = useLanguage();
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [unlocking, setUnlocking] = useState(null);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [checking, setChecking] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    const res = await portalApi.playlists();
    setLoading(false);
    if (res.ok) setPlaylists(res.data?.allPlaylists ?? []);
    else setError(res.message || t.portalLoadError);
  }, [t.portalLoadError]);

  useEffect(() => {
    load();
  }, [load]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return playlists;
    return playlists.filter((p) => p.name?.toLowerCase().includes(q) || (!p.managed && !p.isProtected && p.url?.toLowerCase().includes(q)));
  }, [playlists, query]);

  const activate = async (p) => {
    setBusyId(p._id);
    const res = await portalApi.activate(p._id);
    setBusyId(null);
    if (!res.ok) return toast.error(res.message || t.portalActionError);
    // The API returns the device's list oldest first; show newest first like GET /playList/get.
    if (Array.isArray(res.data?.allPlaylists)) setPlaylists([...res.data.allPlaylists].reverse());
    else load();
  };

  const remove = async () => {
    setBusyId(deleting._id);
    const res = await portalApi.remove(deleting._id);
    setBusyId(null);
    if (!res.ok) return toast.error(res.message || t.portalActionError);
    setPlaylists((list) => list.filter((p) => p._id !== deleting._id));
    setDeleting(null);
  };

  const edit = (p) => {
    if (p.isProtected) {
      setUnlocking(p);
      setPassword("");
      setPasswordError("");
    } else {
      navigate(`editplaylist/${p._id}`, { state: { playlist: p } });
    }
  };

  const unlock = async (e) => {
    e?.preventDefault();
    if (!password) return setPasswordError(t.EnterPassword || t.Password);
    setChecking(true);
    const res = await portalApi.checkPassword(unlocking._id, password);
    setChecking(false);
    if (!res.ok) return setPasswordError(res.message || t.portalActionError);
    const playlist = unlocking;
    setUnlocking(null);
    navigate(`editplaylist/${playlist._id}`, { state: { playlist, password } });
  };

  return (
    <>
      <PortalHeader
        title={t.ManagePlaylistTitle}
        actions={
          <Link to="addplaylist" className="btn-primary btn-sm">
            <Plus size={17} aria-hidden="true" /> {t.AddPlaylist}
          </Link>
        }
      />

      <div className="card overflow-hidden">
        <div className="border-b border-line p-4">
          <label className="relative block">
            <span className="sr-only">{t.portalSearch}</span>
            <Search size={17} className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-subtle" aria-hidden="true" />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.portalSearch} className="input ps-10" />
          </label>
        </div>

        {loading ? (
          <ul className="divide-y divide-line" aria-busy="true">
            {[0, 1, 2].map((i) => (
              <li key={i} className="flex items-center gap-4 p-4">
                <span className="h-10 w-10 animate-pulse rounded-xl bg-surface-2" />
                <span className="h-4 w-40 animate-pulse rounded bg-surface-2" />
              </li>
            ))}
          </ul>
        ) : error ? (
          <div className="p-6">
            <Notice>{error}</Notice>
            <button type="button" onClick={load} className="btn-secondary btn-sm mt-4">
              <RotateCw size={16} aria-hidden="true" /> {t.portalRetry}
            </button>
          </div>
        ) : shown.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-14 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-electric/10 text-electric">
              <ListVideo size={26} aria-hidden="true" />
            </span>
            <p className="mt-4 font-semibold text-fg">{t.portalEmpty}</p>
            {!query && <p className="mt-1 max-w-sm text-sm text-muted">{t.portalEmptyText}</p>}
            {!query && (
              <Link to="addplaylist" className="btn-primary btn-sm mt-5">
                <Plus size={17} aria-hidden="true" /> {t.AddPlaylist}
              </Link>
            )}
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {shown.map((p) => (
              <li key={p._id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${p.isActive ? "bg-gradient-brand text-white" : "bg-surface-2 text-muted"}`}>
                    {p.managed ? <ShieldCheck size={18} aria-hidden="true" /> : <ListVideo size={18} aria-hidden="true" />}
                  </span>
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-2 font-semibold text-fg">
                      <span className="truncate">{p.name}</span>
                      {p.isActive && <span className="chip border-success/30 bg-success/10 text-success">{t.portalActive}</span>}
                    </p>
                    <p className="truncate text-sm text-muted" dir={p.managed || p.isProtected ? undefined : "ltr"} title={p.managed ? t.portalManagedHint : undefined}>
                      {p.managed ? t.portalManaged : p.isProtected ? (
                        <span className="inline-flex items-center gap-1"><Lock size={13} aria-hidden="true" /> {t.portalProtected}</span>
                      ) : p.url}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 sm:shrink-0">
                  <label className="me-2 inline-flex cursor-pointer items-center gap-2 text-sm text-muted">
                    <input
                      type="checkbox"
                      className="peer sr-only"
                      checked={Boolean(p.isActive)}
                      disabled={busyId === p._id || p.isActive}
                      onChange={() => activate(p)}
                      aria-label={`${t.portalSetActive}: ${p.name}`}
                    />
                    <span className="relative h-6 w-11 rounded-full bg-line-strong transition-colors after:absolute after:start-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-gradient-brand peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-electric rtl:peer-checked:after:-translate-x-5" />
                  </label>
                  {!p.managed && (
                    <>
                      <button type="button" onClick={() => edit(p)} className="btn-ghost btn-sm" aria-label={`${t.portalEdit}: ${p.name}`}>
                        <Pencil size={16} aria-hidden="true" />
                        <span className="sm:sr-only">{t.portalEdit}</span>
                      </button>
                      <button type="button" onClick={() => setDeleting(p)} className="btn-ghost btn-sm text-danger hover:text-danger" aria-label={`${t.portalDelete}: ${p.name}`}>
                        <Trash2 size={16} aria-hidden="true" />
                        <span className="sm:sr-only">{t.portalDelete}</span>
                      </button>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Dialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        busy={busyId === deleting?._id}
        title={t.portalDeleteTitle}
        footer={
          <>
            <button type="button" className="btn-secondary" onClick={() => setDeleting(null)} data-autofocus>{t.Cancel}</button>
            <button type="button" className="btn bg-danger text-white hover:brightness-110" onClick={remove} disabled={busyId === deleting?._id}>
              <Trash2 size={16} aria-hidden="true" /> {t.portalDelete}
            </button>
          </>
        }
      >
        <p className="text-[15px] text-muted">
          <strong className="text-fg">{deleting?.name}</strong> — {t.portalDeleteText}
        </p>
      </Dialog>

      <Dialog
        open={Boolean(unlocking)}
        onClose={() => setUnlocking(null)}
        busy={checking}
        title={t.portalPasswordTitle}
        footer={
          <>
            <button type="button" className="btn-secondary" onClick={() => setUnlocking(null)}>{t.Cancel}</button>
            <button type="button" className="btn-primary" onClick={unlock} disabled={checking}>{t.portalContinue}</button>
          </>
        }
      >
        <form onSubmit={unlock}>
          <FormField label={t.Password} error={passwordError}>
            {(f) => <input {...f} type="password" className="input" value={password} onChange={(e) => { setPassword(e.target.value); setPasswordError(""); }} autoComplete="off" />}
          </FormField>
        </form>
      </Dialog>
    </>
  );
}

export default ManagePlaylist;
