import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Lock, Save } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { portalApi } from "../../lib/portalApi";
import { FormField, Notice, PortalHeader } from "../site/ui";

const URL_RE = /^https?:\/\/\S+$/i;

/**
 * Add or edit one of the user's own playlists (POST /playList/add,
 * PUT /playList/update/:id). Body: { name, url, password }; the API marks the
 * playlist protected when a password is sent.
 */
export default function PlaylistForm({ playlist, currentPassword = "" }) {
  const { langValue: t } = useLanguage();
  const navigate = useNavigate();
  const isEdit = Boolean(playlist);
  const [name, setName] = useState(playlist?.name ?? "");
  const [url, setUrl] = useState(playlist?.url ?? "");
  const [isProtected, setIsProtected] = useState(Boolean(playlist?.isProtected));
  const [password, setPassword] = useState(currentPassword);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const found = {};
    if (!name.trim()) found.name = t.portalErrName;
    if (!URL_RE.test(url.trim())) found.url = t.portalErrUrl;
    if (isProtected && !password.trim()) found.password = t.ErrorMessageThree;
    setErrors(found);
    setError("");
    if (Object.keys(found).length) return;

    setSaving(true);
    const body = { name: name.trim(), url: url.trim(), password: isProtected ? password : "" };
    const res = isEdit ? await portalApi.update(playlist._id, body) : await portalApi.add(body);
    setSaving(false);
    if (res.ok) navigate("/manageplaylist");
    else setError(res.message || (isEdit ? t.EditErrorMessageThree : t.portalActionError));
  };

  return (
    <>
      <Link to="/manageplaylist" className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-fg">
        <ArrowLeft size={16} className="rtl:rotate-180" aria-hidden="true" /> {t.ManagePlaylistTitle}
      </Link>
      <PortalHeader title={isEdit ? t.EditPlaylist : t.AddPlaylistTitle || t.AddPlaylist} />
      <form onSubmit={submit} noValidate className="card space-y-5 p-6 sm:p-8">
        <Notice>{error}</Notice>
        <FormField label={t.PlaylistNameOne || t.PlaylistName} error={errors.name}>
          {(f) => <input {...f} className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.EnterPlaylistName} maxLength={80} />}
        </FormField>
        <FormField label={t.PlaylistURLOne || t.PlaylistURL} error={errors.url}>
          {(f) => <input {...f} className="input" dir="ltr" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com/get.php?username=…" autoComplete="off" />}
        </FormField>

        <div className="rounded-xl border border-line bg-surface-2/50 p-4">
          <label className="flex cursor-pointer items-center justify-between gap-4">
            <span className="flex items-center gap-2 font-semibold text-fg">
              <Lock size={17} className="text-electric" aria-hidden="true" /> {t.ProtectedPlaylist}
            </span>
            <input type="checkbox" className="h-5 w-5" checked={isProtected} onChange={(e) => setIsProtected(e.target.checked)} />
          </label>
          <p className="mt-2 text-sm text-muted">
            <span className="font-semibold text-warning">{t.noteFour}:</span> {t.noteDescFour}
          </p>
          {isProtected && (
            <FormField label={t.PasswordOne || t.Password} error={errors.password} className="mt-4">
              {(f) => <input {...f} type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} placeholder={t.EnterpasswordOne} autoComplete="new-password" />}
            </FormField>
          )}
        </div>

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Link to="/manageplaylist" className="btn-secondary">{t.Cancel}</Link>
          <button type="submit" className="btn-primary" disabled={saving}>
            <Save size={17} aria-hidden="true" />
            {saving ? t.Saving : isEdit ? t.SaveChanges : t.AddPlaylist}
          </button>
        </div>
      </form>
    </>
  );
}
