import { useEffect, useState } from "react";
import Icon from "../Icon/Icon";
import { useTranslation } from "../../i18n";
import { MAX_STARS_PER_MINUTE, MIN_STARS_PER_MINUTE, starsPerMinuteOf } from "../../data/stars";

const formatSavedTime = (iso) => {
  if (!iso) return "";
  try {
    const date = new Date(iso);
    return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  } catch {
    return "";
  }
};

const formatBackupDate = (dateStr) => {
  try {
    const [y, m, d] = dateStr.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });
  } catch {
    return dateStr;
  }
};

// The teacher's settings slide in from the right edge, behind the gear in the
// page's bottom-right corner: preview mode, how many stars a minute of focus is
// worth, and the classroom save file.
const SettingsSidebar = ({ settings, onClose }) => {
  const { t } = useTranslation();
  const { isPreviewing, startPreview, stopPreview, starsPerMinute, setStarsPerMinute, sessionMinutes, openSaveFile, openStarAdjustment, localSync, holidayPacks = [], enabledHolidays = [], toggleHoliday } = settings;
  const [confirmRestoreDate, setConfirmRestoreDate] = useState(null);
  const [restoreError, setRestoreError] = useState(null);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  // Preview is something to look at, so the sidebar gets out of the way.
  const togglePreview = () => {
    if (isPreviewing) return stopPreview();
    startPreview();
    onClose();
  };

  const adjustStars = () => {
    onClose();
    openStarAdjustment();
  };

  const saveClassroom = () => {
    onClose();
    openSaveFile();
  };

  return (
    <div
      className="settings-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside className="settings-sidebar" role="dialog" aria-modal="true" aria-labelledby="settings-title">
        <header className="settings-heading">
          <div>
            <p className="card-label">{t("settings.label")}</p>
            <h2 id="settings-title">{t("settings.title")}</h2>
          </div>
          <button className="settings-close" type="button" aria-label={t("settings.close")} autoFocus onClick={onClose}>
            &times;
          </button>
        </header>

        <section className="settings-section">
          <h3><Icon name="eye" /> {t("settings.preview.title")}</h3>
          <p>{t("settings.preview.body")}</p>
          <button className={isPreviewing ? "outline" : "primary"} type="button" onClick={togglePreview}>
            {isPreviewing ? t("app.preview.exit") : t("app.preview.start")}
          </button>
        </section>

        <section className="settings-section">
          <h3><span aria-hidden="true">★</span> {t("settings.stars.title")}</h3>
          <p>{t("settings.stars.body")}</p>
          <div className="stars-stepper">
            <button
              type="button"
              aria-label={t("settings.stars.fewer")}
              disabled={starsPerMinute <= MIN_STARS_PER_MINUTE}
              onClick={() => setStarsPerMinute(starsPerMinute - 1)}
            >
              <Icon name="minus" />
            </button>
            <label>
              <input
                type="number"
                min={MIN_STARS_PER_MINUTE}
                max={MAX_STARS_PER_MINUTE}
                step="1"
                inputMode="numeric"
                value={starsPerMinute}
                onChange={(event) => setStarsPerMinute(starsPerMinuteOf(Number(event.target.value) || MIN_STARS_PER_MINUTE))}
              />
              <span>{t("settings.stars.unit")}</span>
            </label>
            <button
              type="button"
              aria-label={t("settings.stars.more")}
              disabled={starsPerMinute >= MAX_STARS_PER_MINUTE}
              onClick={() => setStarsPerMinute(starsPerMinute + 1)}
            >
              <Icon name="plus" />
            </button>
          </div>
          <p className="settings-example">
            {t("settings.stars.example", { minutes: sessionMinutes, stars: sessionMinutes * starsPerMinute })}
          </p>
          <button className="outline settings-small-button" type="button" onClick={adjustStars}>
            {t("settings.stars.adjust")}
          </button>
        </section>

        {holidayPacks.length > 0 && toggleHoliday && (
          <section className="settings-section">
            <h3><span aria-hidden="true">🕎</span> {t("settings.holidays.title")}</h3>
            <p>{t("settings.holidays.body")}</p>
            <ul className="holiday-toggle-list">
              {holidayPacks.map((pack) => {
                const enabled = enabledHolidays.includes(pack.id);
                return (
                  <li key={pack.id}>
                    <label className={`holiday-toggle-row ${enabled ? "is-enabled" : ""}`}>
                      <input
                        type="checkbox"
                        checked={enabled}
                        onChange={() => toggleHoliday(pack.id)}
                      />
                      <span className="holiday-toggle-icon" aria-hidden="true">{pack.icon}</span>
                      <span className="holiday-toggle-text">
                        <b>{t(`holiday.${pack.id}.name`)}</b>
                        <small>{t(`holiday.${pack.id}.detail`)}</small>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        <section className="settings-section">
          <h3><Icon name="bookmark" /> {t("settings.save.title")}</h3>
          {localSync && (
            <div className={`local-save-status status-${localSync.status}`} role="status">
              <i className="local-save-dot" aria-hidden="true" />
              <span>
                {localSync.status === "saving"
                  ? t("settings.autoSave.saving")
                  : localSync.status === "saved"
                    ? t("settings.autoSave.saved", { time: formatSavedTime(localSync.lastSavedAt) })
                    : localSync.status === "checking"
                      ? t("settings.autoSave.checking")
                      : t("settings.autoSave.browserOnly")}
              </span>
            </div>
          )}
          <p>{t("settings.save.body")}</p>
          <button className="outline" type="button" onClick={saveClassroom}>
            {t("header.saveClassroom")}
          </button>

          {localSync?.backups?.length > 0 && (
            <div className="daily-backups">
              <h4>{t("settings.autoSave.dailyTitle")}</h4>
              <p className="daily-backups-hint">{t("settings.autoSave.dailyBody")}</p>
              <ul className="daily-backups-list">
                {localSync.backups.slice(0, 7).map((backup) => (
                  <li key={backup.date} className="daily-backup-row">
                    <div>
                      <b>{formatBackupDate(backup.date)}</b>
                      <small>{t("settings.autoSave.backupMeta", { classes: backup.classCount, stars: backup.totalStars })}</small>
                    </div>
                    {confirmRestoreDate === backup.date ? (
                      <div className="daily-backup-confirm">
                        <button
                          type="button"
                          className="outline settings-small-button"
                          onClick={() => setConfirmRestoreDate(null)}
                        >
                          {t("classes.cancel")}
                        </button>
                        <button
                          type="button"
                          className="primary settings-small-button"
                          onClick={async () => {
                            setRestoreError(null);
                            try {
                              await localSync.restoreBackup(backup.date);
                            } catch {
                              setRestoreError(t("settings.autoSave.restoreFailed"));
                              setConfirmRestoreDate(null);
                            }
                          }}
                        >
                          {t("settings.autoSave.confirmRestore")}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="outline settings-small-button"
                        onClick={() => setConfirmRestoreDate(backup.date)}
                      >
                        {t("settings.autoSave.restore")}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
              {restoreError && <p className="help-text" role="alert">{restoreError}</p>}
            </div>
          )}
        </section>
      </aside>
    </div>
  );
};

export default SettingsSidebar;
