import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";

// Phone side of "Set up with your phone" (QR code on the TV).
// The QR link carries only a short-lived, single-use token (?t=...).
// Playlist credentials are sent in the POST body over HTTPS and are never put
// in a URL. The TV continues by itself once this form succeeds.
const API_BASE = import.meta.env.VITE_API_URL || "https://servo-back.onrender.com";

async function api(path, options) {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
    let data = null;
    try {
      data = await res.json();
    } catch {
      data = null;
    }
    return { ok: res.ok, status: res.status, data: data || {} };
  } catch {
    return { ok: false, status: 0, data: { message: "Could not reach the Servo server. Check your connection and try again." } };
  }
}

function useCountdown(expiresAt) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  if (!expiresAt) return null;
  return Math.max(0, Math.round((new Date(expiresAt).getTime() - now) / 1000));
}

const field =
  "w-full rounded-lg border border-gray-600 bg-gray-900 px-4 py-3 text-base text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none";

export default function Setup() {
  const { search } = useLocation();
  const token = useMemo(() => new URLSearchParams(search).get("t") || "", [search]);
  const [phase, setPhase] = useState("loading"); // loading | ready | invalid | expired | done | error
  const [info, setInfo] = useState(null);
  const [message, setMessage] = useState("");
  const [mode, setMode] = useState("xtream");
  const [form, setForm] = useState({ name: "", host: "", username: "", password: "", url: "", code: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const secondsLeft = useCountdown(info?.expires_at);

  useEffect(() => {
    if (!/^[A-Za-z0-9_-]{32}$/.test(token)) {
      setPhase("invalid");
      return;
    }
    api(`/setup/token/${encodeURIComponent(token)}`).then((r) => {
      if (r.ok) {
        setInfo(r.data);
        setPhase("ready");
      } else if (r.status === 410) {
        setPhase(r.data.status === "completed" ? "done" : "expired");
        setMessage(r.data.message || "");
      } else if (r.status === 404) {
        setPhase("invalid");
      } else {
        setPhase("error");
        setMessage(r.data.message || "Something went wrong. Please try again.");
      }
    });
  }, [token]);

  useEffect(() => {
    if (phase === "ready" && secondsLeft === 0) setPhase("expired");
  }, [phase, secondsLeft]);

  const set = (k) => (e) => {
    setForm({ ...form, [k]: e.target.value });
    setErrors({ ...errors, [k]: "", form: "" });
  };

  const submit = async (e) => {
    e.preventDefault();
    const next = {};
    const hasPlaylist = mode === "xtream" ? form.host || form.username || form.password : form.url;
    if (mode === "xtream" && hasPlaylist) {
      if (!/^https?:\/\/\S+$/i.test(form.host.trim())) next.host = "Enter the server address, starting with http:// or https://";
      if (!form.username.trim()) next.username = "Enter the username";
      if (!form.password) next.password = "Enter the password";
    }
    if (mode === "m3u" && hasPlaylist && !/^https?:\/\/\S+$/i.test(form.url.trim())) next.url = "Enter a URL starting with http:// or https://";
    if (!hasPlaylist && !form.code.trim()) next.form = "Enter your playlist, an activation code, or both.";
    if (form.code.trim() && !/^[0-9A-Za-z-]{6,20}$/.test(form.code.trim())) next.code = "Activation codes contain only digits and letters.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const body = { playlist_name: form.name.trim() || undefined, activation_code: form.code.trim() || undefined };
    if (hasPlaylist && mode === "xtream") body.xtream = { host: form.host.trim(), username: form.username.trim(), password: form.password };
    if (hasPlaylist && mode === "m3u") body.playlist_url = form.url.trim();

    setSubmitting(true);
    const r = await api(`/setup/token/${encodeURIComponent(token)}/complete`, { method: "POST", body: JSON.stringify(body) });
    setSubmitting(false);
    if (r.ok) {
      setMessage(r.data.message || "Done. Your TV is loading the playlist now.");
      setPhase("done");
      setForm({ name: "", host: "", username: "", password: "", url: "", code: "" }); // do not keep secrets in memory
    } else if (r.status === 410) {
      setPhase("expired");
      setMessage(r.data.message || "");
    } else if (r.data.reason && ["invalid", "used", "expired", "revoked"].includes(r.data.reason)) {
      setErrors({ code: r.data.message });
    } else {
      setErrors({ form: r.data.message || "The details could not be saved. Please try again." });
    }
  };

  const shell = (children) => (
    <section className="mx-auto max-w-xl px-4 py-10 text-white">
      <h1 className="mb-2 text-3xl font-bold">Set up your TV</h1>
      {children}
    </section>
  );

  if (phase === "loading") return shell(<p className="text-gray-400">Checking the code from your TV…</p>);
  if (phase === "invalid")
    return shell(<p className="text-gray-300">This setup link is not valid. On the TV, open <b>Settings → Activation &amp; phone setup</b> and scan the new code.</p>);
  if (phase === "expired")
    return shell(<p className="text-gray-300">{message || "This setup code has expired."} On the TV, choose <b>New code</b> and scan again.</p>);
  if (phase === "error") return shell(<p className="text-red-400">{message}</p>);
  if (phase === "done")
    return shell(
      <div className="rounded-xl border border-green-600 bg-green-900/30 p-5">
        <p className="text-lg font-semibold text-green-300">{message}</p>
        <p className="mt-2 text-gray-300">You can close this page.</p>
      </div>
    );

  const m = secondsLeft === null ? "" : `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, "0")}`;
  return shell(
    <>
      <p className="mb-6 text-gray-400">
        TV {info?.device?.id} · code valid for <span className="font-semibold text-white">{m}</span>
      </p>
      <form onSubmit={submit} className="space-y-5" autoComplete="off" noValidate>
        <div>
          <label className="mb-1 block text-sm text-gray-300" htmlFor="setup-name">Playlist name (optional)</label>
          <input id="setup-name" className={field} value={form.name} onChange={set("name")} placeholder="My playlist" maxLength={60} />
        </div>
        <div className="flex gap-2" role="tablist">
          {[
            ["xtream", "Xtream login"],
            ["m3u", "M3U link"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={mode === id}
              onClick={() => setMode(id)}
              className={`flex-1 rounded-lg px-4 py-2 text-sm font-semibold ${mode === id ? "bg-blue-600 text-white" : "bg-gray-800 text-gray-300"}`}
            >
              {label}
            </button>
          ))}
        </div>
        {mode === "xtream" ? (
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-sm text-gray-300" htmlFor="setup-host">Server address</label>
              <input id="setup-host" className={field} value={form.host} onChange={set("host")} placeholder="http://example.com:8080" inputMode="url" autoCapitalize="none" spellCheck={false} />
              {errors.host && <p className="mt-1 text-sm text-red-400">{errors.host}</p>}
            </div>
            <div>
              <label className="mb-1 block text-sm text-gray-300" htmlFor="setup-user">Username</label>
              <input id="setup-user" className={field} value={form.username} onChange={set("username")} autoCapitalize="none" spellCheck={false} />
              {errors.username && <p className="mt-1 text-sm text-red-400">{errors.username}</p>}
            </div>
            <div>
              <label className="mb-1 block text-sm text-gray-300" htmlFor="setup-pass">Password</label>
              <input id="setup-pass" type="password" className={field} value={form.password} onChange={set("password")} autoComplete="new-password" />
              {errors.password && <p className="mt-1 text-sm text-red-400">{errors.password}</p>}
            </div>
          </div>
        ) : (
          <div>
            <label className="mb-1 block text-sm text-gray-300" htmlFor="setup-url">Playlist URL</label>
            <input id="setup-url" className={field} value={form.url} onChange={set("url")} placeholder="http://example.com/get.php?..." inputMode="url" autoCapitalize="none" spellCheck={false} />
            {errors.url && <p className="mt-1 text-sm text-red-400">{errors.url}</p>}
          </div>
        )}
        <div>
          <label className="mb-1 block text-sm text-gray-300" htmlFor="setup-code">Activation code (optional)</label>
          <input id="setup-code" className={`${field} tracking-widest`} value={form.code} onChange={set("code")} inputMode="numeric" placeholder="00000000" maxLength={20} />
          {errors.code && <p className="mt-1 text-sm text-red-400">{errors.code}</p>}
        </div>
        {errors.form && <p className="text-sm text-red-400">{errors.form}</p>}
        <button type="submit" disabled={submitting} className="w-full rounded-lg bg-blue-600 px-4 py-3 text-lg font-semibold text-white disabled:opacity-60">
          {submitting ? "Sending to your TV…" : "Send to my TV"}
        </button>
        <p className="text-xs text-gray-500">Your details go straight to the Servo server over a secure connection and are linked only to this TV.</p>
      </form>
    </>
  );
}
