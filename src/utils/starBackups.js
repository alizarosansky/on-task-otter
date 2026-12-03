import { CLASSES_KEY, saveData, SETTINGS_KEY } from "./storage";

export const STAR_BACKUPS_KEY = "onTaskOtterStarBackups";
const MAX_STAR_BACKUPS = 20;

export const loadStarBackups = () => {
  try {
    const raw = localStorage.getItem(STAR_BACKUPS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

/**
 * Saves a restorable snapshot of all classes and settings whenever stars are
 * earned, spent, or manually adjusted. Works in any browser (including GitHub Pages).
 */
export const recordStarBackup = ({ reason, className, starDelta, data }) => {
  const classes = data?.onTaskOtterClasses?.classes ?? [];
  const totalStars = classes.reduce((sum, item) => sum + (item?.progress?.stars ?? 0), 0);
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
    reason,
    className,
    starDelta,
    classCount: classes.length,
    totalStars,
    data,
  };
  const next = [entry, ...loadStarBackups()].slice(0, MAX_STAR_BACKUPS);
  try {
    localStorage.setItem(STAR_BACKUPS_KEY, JSON.stringify(next));
  } catch {
    // If browser storage is nearly full, keep fewer snapshots and retry once.
    try {
      localStorage.setItem(STAR_BACKUPS_KEY, JSON.stringify(next.slice(0, 5)));
    } catch {
      // Ignore if storage is unavailable.
    }
  }
  return next;
};

export const restoreStarBackup = (id) => {
  const match = loadStarBackups().find((item) => item.id === id);
  if (!match?.data?.onTaskOtterSettings || !match?.data?.onTaskOtterClasses) {
    throw new Error("Backup not found");
  }
  saveData(SETTINGS_KEY, match.data.onTaskOtterSettings);
  saveData(CLASSES_KEY, match.data.onTaskOtterClasses);
  return match.data;
};
