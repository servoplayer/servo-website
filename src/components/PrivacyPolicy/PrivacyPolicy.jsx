import { useLanguage } from '../../contexts/LanguageContext';
import LegalPage from '../site/LegalPage';
import { CONTACT } from '../../lib/site';

/** The privacy text the site has always shown; used until a policy is published in the admin dashboard. */
function DefaultPrivacy() {
  const { langValue: t } = useLanguage();
  return (
    <div className="prose-servo">
      <p className="text-sm text-subtle">{t.privacyPolicyLastUpdated}</p>
      <h2>{t.contactInfoTitle}</h2>
      <ul>
        <li><strong>{t.companyNameLabel}:</strong> SERVO Player</li>
        <li>
          <strong>{t.phoneLabel}:</strong>{' '}
          {CONTACT.phones.map((p, i) => (
            <span key={p.tel} dir="ltr">{i > 0 && ' · '}<a href={`tel:${p.tel}`}>{p.display}</a></span>
          ))}
        </li>
        <li><strong>{t.emailLabel}:</strong> <a href={`mailto:${CONTACT.email}`} dir="ltr">{CONTACT.email}</a></li>
      </ul>
      <h2>{t.refundPolicyTitle}</h2>
      <p>{t.refundPolicyText1}</p>
      <p>{t.refundPolicyText2}</p>
      <p>{t.refundPolicyText3}</p>
      <p>{t.refundContactText} <a href={`mailto:${CONTACT.email}`} dir="ltr">{CONTACT.email}</a></p>
    </div>
  );
}

export default function PrivacyPolicy() {
  const { langValue: t } = useLanguage();
  return <LegalPage page="Privacy_Policy" title={t.privacyPolicyTitle || t.footerPrivacy} fallback={<DefaultPrivacy />} />;
}
