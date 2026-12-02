import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export default function NotFound() {
  const { langValue: t } = useLanguage();
  return (
    <section className="relative flex min-h-[70vh] items-center pt-24">
      <div className="bg-ambient pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-site relative text-center">
        <p className="font-display text-7xl font-extrabold text-gradient sm:text-8xl">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold text-fg">{t.notFoundTitle}</h1>
        <p className="mt-2 text-muted">{t.notFoundText}</p>
        <Link to="/" className="btn-primary mt-8">
          <ArrowLeft size={18} className="rtl:rotate-180" aria-hidden="true" /> {t.legalBack}
        </Link>
      </div>
    </section>
  );
}
