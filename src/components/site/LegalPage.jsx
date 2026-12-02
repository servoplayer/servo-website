import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, FileText } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { getJson } from "../../lib/site";
import { Notice } from "./ui";

/**
 * Removes active content from admin-authored HTML before it is rendered:
 * scripts, embedded frames/objects, inline event handlers and javascript: URLs.
 */
export function sanitizeHtml(html = "") {
  if (typeof DOMParser === "undefined") return "";
  const doc = new DOMParser().parseFromString(String(html), "text/html");
  doc.querySelectorAll("script, style, iframe, object, embed, link, meta, form").forEach((el) => el.remove());
  doc.body.querySelectorAll("*").forEach((el) => {
    [...el.attributes].forEach((attr) => {
      const name = attr.name.toLowerCase();
      const value = attr.value.trim().toLowerCase();
      if (name.startsWith("on") || ((name === "href" || name === "src") && /^(javascript|data|vbscript):/.test(value))) {
        el.removeAttribute(attr.name);
      }
    });
    if (el.tagName === "A") {
      el.setAttribute("rel", "noopener noreferrer");
      el.setAttribute("target", "_blank");
    }
  });
  return doc.body.innerHTML;
}

/**
 * A legal page edited in the admin dashboard (Website & app content), loaded
 * from GET /footerContent/get?page=<page>. `fallback` is shown while the page
 * has no published content.
 */
export default function LegalPage({ page, title, fallback = null }) {
  const { langValue: t } = useLanguage();
  const [state, setState] = useState({ loading: true, html: "", error: false });

  useEffect(() => {
    const controller = new AbortController();
    setState({ loading: true, html: "", error: false });
    getJson(`/footerContent/get?page=${encodeURIComponent(page)}`, { signal: controller.signal }).then((res) => {
      if (res.aborted) return;
      const html = res.ok ? sanitizeHtml(res.data?.footerContent?.content || "") : "";
      setState({ loading: false, html: html.replace(/<p><br><\/p>/g, "").trim() ? html : "", error: !res.ok && res.status !== 404 });
    });
    window.scrollTo(0, 0);
    return () => controller.abort();
  }, [page]);

  return (
    <section className="relative pb-20 pt-28 lg:pt-36">
      <div className="bg-ambient pointer-events-none absolute inset-x-0 top-0 h-72" aria-hidden="true" />
      <div className="container-site relative max-w-4xl">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-fg">
          <ArrowLeft size={16} className="rtl:rotate-180" aria-hidden="true" /> {t.legalBack}
        </Link>
        <div className="mt-6 flex items-center gap-3">
          <span className="icon-tile"><FileText size={22} aria-hidden="true" /></span>
          <h1 className="h-section">{title}</h1>
        </div>
        <div className="card mt-8 p-6 sm:p-10">
          {state.loading ? (
            <div className="space-y-3" aria-busy="true">
              {[90, 75, 85, 60].map((w) => <div key={w} className="h-4 animate-pulse rounded bg-surface-2" style={{ width: `${w}%` }} />)}
            </div>
          ) : state.html ? (
            <div className="prose-servo" dangerouslySetInnerHTML={{ __html: state.html }} />
          ) : fallback ? (
            fallback
          ) : state.error ? (
            <Notice>{t.legalLoadError}</Notice>
          ) : (
            <p className="text-muted">{t.legalNotPublished}</p>
          )}
        </div>
      </div>
    </section>
  );
}
