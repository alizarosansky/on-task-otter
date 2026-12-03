import OtterMark from "../Otter/OtterMark";
import ClassPicker from "../Classes/ClassPicker";
import Icon from "../Icon/Icon";
import { useTranslation } from "../../i18n";

const Header = ({ header }) => {
  const { t } = useTranslation();
  const { onOpenMicrophone, classes } = header ?? {};
  return (
    <header className="app-header">
      <div className="app-header-start">
        <div className="brand">
          <OtterMark />
          <span className="brand-name">{t("app.name")}</span>
        </div>
      </div>

      {header && (
        <div className="app-header-actions">
          <button
            className="export-import-trigger microphone-trigger"
            type="button"
            aria-label={t("mic.title")}
            onClick={onOpenMicrophone}
          >
            <Icon name="mic" />
            <span className="microphone-trigger-word">{t("mic.title")}</span>
          </button>
          {classes && <ClassPicker {...classes} />}
        </div>
      )}
    </header>
  );
};

export default Header;
