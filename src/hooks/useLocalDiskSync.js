import { useCallback, useEffect, useRef, useState } from "react";
import { CLASSES_KEY, saveData, SETTINGS_KEY } from "../utils/storage";

const DISK_SAVED_AT_KEY = "onTaskOtterDiskSavedAt";

const readLocalSavedAt = () => {
  try {
    return localStorage.getItem(DISK_SAVED_AT_KEY) || null;
  } catch {
    return null;
  }
};

const writeLocalSavedAt = (timestamp) => {
  try {
    if (timestamp) localStorage.setItem(DISK_SAVED_AT_KEY, timestamp);
  } catch {
    // Ignore storage errors if browser blocks storage.
  }
};

const isFreshEmptyClassroom = (data) => {
  const classes = data?.onTaskOtterClasses?.classes;
  if (!Array.isArray(classes) || classes.length !== 1) return false;
  const first = classes[0];
  return (
    !first.name &&
    (first.progress?.stars ?? 0) === 0 &&
    (first.progress?.totalStars ?? 0) === 0 &&
    (first.progress?.history?.length ?? 0) === 0 &&
    (first.rewards?.unlocked?.length ?? 0) === 0 &&
    (first.house?.houseItemsOwned?.length ?? 0) === 0
  );
};

/**
 * Automatically saves classroom data to disk (via the local server's
 * `/api/local-save` endpoints) and keeps a daily dated backup so students
 * never lose their stars or purchased items.
 */
export const useLocalDiskSync = (classroomData) => {
  const [status, setStatus] = useState("checking"); // "checking" | "saving" | "saved" | "offline"
  const [lastSavedAt, setLastSavedAt] = useState(readLocalSavedAt);
  const [backups, setBackups] = useState([]);
  const [ready, setReady] = useState(false);

  const serialized = JSON.stringify(classroomData);
  const lastSyncedRef = useRef(null);
  const latestPayloadRef = useRef(serialized);
  latestPayloadRef.current = serialized;

  const pushToDisk = useCallback(async (payloadString) => {
    setStatus("saving");
    try {
      const response = await fetch("/api/local-save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: JSON.parse(payloadString) }),
      });
      if (!response.ok) throw new Error("Save failed");
      const result = await response.json();
      lastSyncedRef.current = payloadString;
      if (result.updatedAt) {
        writeLocalSavedAt(result.updatedAt);
        setLastSavedAt(result.updatedAt);
      }
      if (Array.isArray(result.backups)) setBackups(result.backups);
      setStatus("saved");
    } catch {
      setStatus("offline");
    }
  }, []);

  // On startup, check if a newer save exists on disk (e.g. after browser cache clear).
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const response = await fetch("/api/local-save");
        if (!response.ok) throw new Error("Local save unavailable");
        const result = await response.json();
        if (cancelled) return;

        if (Array.isArray(result.backups)) setBackups(result.backups);

        const localAt = readLocalSavedAt();
        const diskAt = result.updatedAt;
        const shouldRestoreFromDisk =
          result.exists &&
          result.data?.onTaskOtterSettings &&
          result.data?.onTaskOtterClasses &&
          (
            (isFreshEmptyClassroom(JSON.parse(latestPayloadRef.current)) && !isFreshEmptyClassroom(result.data)) ||
            (diskAt && (!localAt || diskAt > localAt))
          );

        if (shouldRestoreFromDisk) {
          saveData(SETTINGS_KEY, result.data.onTaskOtterSettings);
          saveData(CLASSES_KEY, result.data.onTaskOtterClasses);
          writeLocalSavedAt(diskAt || new Date().toISOString());
          window.location.reload();
          return;
        }

        if (diskAt) setLastSavedAt(diskAt);
        setReady(true);
      } catch {
        if (!cancelled) {
          setStatus("offline");
          setReady(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // Debounced auto-save whenever any classroom data changes.
  useEffect(() => {
    if (!ready) return;
    if (serialized === lastSyncedRef.current) return;

    const timer = setTimeout(() => {
      pushToDisk(serialized);
    }, 400);

    return () => clearTimeout(timer);
  }, [ready, serialized, pushToDisk]);

  // Flush unsaved changes if the teacher closes the tab or computer at the end of the day.
  useEffect(() => {
    if (!ready) return;
    const flushOnLeave = () => {
      if (latestPayloadRef.current === lastSyncedRef.current) return;
      try {
        const blob = new Blob(
          [JSON.stringify({ data: JSON.parse(latestPayloadRef.current) })],
          { type: "application/json" },
        );
        navigator.sendBeacon("/api/local-save", blob);
      } catch {
        // Best-effort flush on tab close.
      }
    };
    window.addEventListener("pagehide", flushOnLeave);
    window.addEventListener("beforeunload", flushOnLeave);
    return () => {
      window.removeEventListener("pagehide", flushOnLeave);
      window.removeEventListener("beforeunload", flushOnLeave);
    };
  }, [ready]);

  const restoreBackup = useCallback(async (date) => {
    const response = await fetch("/api/local-save/restore", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date }),
    });
    if (!response.ok) throw new Error("Could not restore backup");
    const result = await response.json();
    if (!result.data?.onTaskOtterSettings || !result.data?.onTaskOtterClasses) {
      throw new Error("Invalid backup data");
    }
    saveData(SETTINGS_KEY, result.data.onTaskOtterSettings);
    saveData(CLASSES_KEY, result.data.onTaskOtterClasses);
    writeLocalSavedAt(result.updatedAt || new Date().toISOString());
    window.location.reload();
  }, []);

  const saveNow = useCallback(() => {
    if (!ready) return;
    pushToDisk(latestPayloadRef.current);
  }, [ready, pushToDisk]);

  return {
    status,
    lastSavedAt,
    backups,
    restoreBackup,
    saveNow,
  };
};
