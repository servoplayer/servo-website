import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { AlertCircle, CheckCircle2, X } from "lucide-react";

/** Page title block used by the customer portal pages. */
export function PortalHeader({ title, description, actions }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="font-display text-2xl font-bold tracking-tight text-fg sm:text-3xl">{title}</h1>
        {description && <p className="mt-1.5 max-w-2xl text-[15px] text-muted">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

/** Label + control + hint/error, wired for screen readers via a render prop. */
export function FormField({ label, hint, error, children, className = "" }) {
  const id = useId();
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined;
  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="label">
          {label}
        </label>
      )}
      {children({ id, "aria-describedby": describedBy, "aria-invalid": error ? true : undefined })}
      {error ? (
        <p id={`${id}-err`} className="mt-1.5 text-sm text-danger">{error}</p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-subtle">{hint}</p>
      ) : null}
    </div>
  );
}

/** Inline status message (success or error). */
export function Notice({ tone = "error", children }) {
  if (!children) return null;
  const Icon = tone === "success" ? CheckCircle2 : AlertCircle;
  const cls = tone === "success" ? "border-success/30 bg-success/10 text-success" : "border-danger/30 bg-danger/10 text-danger";
  return (
    <p role={tone === "success" ? "status" : "alert"} className={`flex items-start gap-2 rounded-xl border px-4 py-3 text-sm font-medium ${cls}`}>
      <Icon size={17} className="mt-px shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

/** Accessible dialog: Escape/backdrop close, focus moved in and restored. */
export function Dialog({ open, onClose, title, children, footer, busy = false }) {
  const titleId = useId();
  const panel = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement;
    (panel.current?.querySelector("input, select, textarea, [data-autofocus]") || panel.current?.querySelector("button"))?.focus();
    const onKey = (e) => e.key === "Escape" && !busy && closeRef.current?.();
    document.addEventListener("keydown", onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [open, busy]);

  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => !busy && onClose()} aria-hidden="true" />
      <div ref={panel} role="dialog" aria-modal="true" aria-labelledby={titleId} className="card relative w-full animate-fade-up rounded-b-none p-6 sm:max-w-md sm:rounded-2xl">
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="font-display text-lg font-bold text-fg">{title}</h2>
          <button type="button" onClick={onClose} disabled={busy} className="btn-ghost btn-sm -me-2 -mt-1" aria-label="Close">
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="mt-3">{children}</div>
        {footer && <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">{footer}</div>}
      </div>
    </div>,
    document.body,
  );
}
