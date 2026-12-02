import { useLanguage } from "../../contexts/LanguageContext";
import LegalPage from "../site/LegalPage";

export default function TermsCondition() {
  const { langValue: t } = useLanguage();
  return <LegalPage page="Terms_Conditions" title={t.footerTerms} />;
}
