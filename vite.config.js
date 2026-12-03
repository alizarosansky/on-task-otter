import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";

/** Local calendar date as YYYY-MM-DD so daily backups follow the school day. */
function localDateStamp(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Atomically writes JSON to disk so a sudden shutdown never corrupts a save. */
function writeJsonAtomic(filePath, payload) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const tempPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(payload, null, 2), "utf8");
  fs.renameSync(tempPath, filePath);
}

/** Reads the body of an incoming HTTP request as JSON. */
function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 5 * 1024 * 1024) {
        reject(new Error("Payload too large"));
        req.destroy();
      }
    });
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

/**
 * Automatically saves classroom data to disk inside `saves/classroom-data.json`
 * plus a daily snapshot at `saves/daily/YYYY-MM-DD.json` so students never lose
 * stars or purchased items between school days.
 */
function localClassroomSave(rootDir) {
  const savesDir = path.join(rootDir, "saves");
  const dailyDir = path.join(savesDir, "daily");
  const latestFile = path.join(savesDir, "classroom-data.json");

  const listBackups = () => {
    if (!fs.existsSync(dailyDir)) return [];
    const files = fs.readdirSync(dailyDir).filter((name) => /^\d{4}-\d{2}-\d{2}\.json$/.test(name));
    return files
      .sort()
      .reverse()
      .slice(0, 30)
      .map((name) => {
        const date = name.replace(/\.json$/, "");
        try {
          const parsed = JSON.parse(fs.readFileSync(path.join(dailyDir, name), "utf8"));
          const classes = parsed?.data?.onTaskOtterClasses?.classes ?? [];
          const totalStars = classes.reduce((sum, item) => sum + (item?.progress?.stars ?? 0), 0);
          return {
            date,
            updatedAt: parsed?.updatedAt ?? null,
            classCount: classes.length,
            totalStars,
          };
        } catch {
          return { date, updatedAt: null, classCount: 0, totalStars: 0 };
        }
      });
  };

  const attachMiddleware = (middlewares) => {
    middlewares.use(async (req, res, next) => {
      const url = req.url?.split("?")[0];
      if (!url || !url.startsWith("/api/local-save")) return next();

      try {
        if (url === "/api/local-save" && req.method === "GET") {
          const backups = listBackups();
          if (!fs.existsSync(latestFile)) {
            return sendJson(res, 200, { exists: false, backups });
          }
          const saved = JSON.parse(fs.readFileSync(latestFile, "utf8"));
          return sendJson(res, 200, {
            exists: true,
            updatedAt: saved.updatedAt ?? null,
            data: saved.data ?? null,
            backups,
          });
        }

        if (url === "/api/local-save" && req.method === "POST") {
          const body = await readJsonBody(req);
          if (!body?.data?.onTaskOtterSettings || !body?.data?.onTaskOtterClasses) {
            return sendJson(res, 400, { error: "Missing classroom data" });
          }
          const updatedAt = new Date().toISOString();
          const date = localDateStamp();
          const record = {
            app: "On-task Otter",
            version: 2,
            updatedAt,
            date,
            data: body.data,
          };
          writeJsonAtomic(latestFile, record);
          writeJsonAtomic(path.join(dailyDir, `${date}.json`), record);
          return sendJson(res, 200, {
            ok: true,
            updatedAt,
            date,
            backups: listBackups(),
          });
        }

        if (url === "/api/local-save/backups" && req.method === "GET") {
          return sendJson(res, 200, { backups: listBackups() });
        }

        if (url === "/api/local-save/restore" && req.method === "POST") {
          const body = await readJsonBody(req);
          const date = String(body?.date ?? "");
          if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
            return sendJson(res, 400, { error: "Invalid backup date" });
          }
          const backupFile = path.join(dailyDir, `${date}.json`);
          if (!fs.existsSync(backupFile)) {
            return sendJson(res, 404, { error: "Backup not found" });
          }
          const saved = JSON.parse(fs.readFileSync(backupFile, "utf8"));
          const updatedAt = new Date().toISOString();
          const restored = { ...saved, updatedAt };
          writeJsonAtomic(latestFile, restored);
          return sendJson(res, 200, {
            ok: true,
            updatedAt,
            data: restored.data,
            backups: listBackups(),
          });
        }

        return sendJson(res, 404, { error: "Not found" });
      } catch (err) {
        return sendJson(res, 500, { error: err?.message ?? "Local save error" });
      }
    });
  };

  return {
    name: "local-classroom-save",
    configureServer(server) {
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares);
    },
  };
}

// Adds the Cloudflare Web Analytics beacon to built pages. CF_BEACON_TOKEN is
// set only on the production Vercel environment, so dev servers, local builds
// and preview deploys don't count visits.
function cloudflareAnalytics(token) {
  return {
    name: "cloudflare-analytics",
    apply: "build",
    transformIndexHtml() {
      if (!token) return [];
      return [
        {
          tag: "script",
          attrs: {
            defer: true,
            src: "https://static.cloudflareinsights.com/beacon.min.js",
            "data-cf-beacon": JSON.stringify({ token }),
          },
          injectTo: "body",
        },
      ];
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    base: "./",
    plugins: [react(), localClassroomSave(process.cwd()), cloudflareAnalytics(env.CF_BEACON_TOKEN)],
    server: {
      allowedHosts: [".exe.xyz", ".edtechathon.com"],
    },
    preview: {
      allowedHosts: [".exe.xyz", ".edtechathon.com"],
    },
  };
});
