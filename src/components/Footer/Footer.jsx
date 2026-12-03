import Link from "../Link/Link";
import { useTranslation } from "../../i18n";

const Footer = () => {
  const { t } = useTranslation();

  return (
  <footer className="site-footer">
    <span className="teacher-dev-credit">
      {t("footer.builtBy")}
    </span>
    <Link href="/about">{t("footer.about")}</Link>
    <Link href="/privacy">{t("footer.privacy")}</Link>
  </footer>
  );
};

export default Footer;
