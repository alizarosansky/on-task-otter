import { useTranslation } from "../../i18n";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="site-footer">
      <span className="teacher-dev-credit">
        {t("footer.builtBy")}
      </span>
      <span className="footer-fork-credit">
        {t("footer.forkedFrom")}{" "}
        <a href="https://teacher.dev" target="_blank" rel="noopener noreferrer">
          teacher.dev
        </a>
      </span>
    </footer>
  );
};

export default Footer;
