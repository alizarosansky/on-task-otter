import { useTranslation } from "../../i18n";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="site-footer">
      <span className="teacher-dev-credit">
        {t("footer.builtBy")}
      </span>
    </footer>
  );
};

export default Footer;
