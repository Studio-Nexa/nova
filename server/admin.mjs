import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { exec } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT, "src", "data");
const PHOTOS_DIR = path.join(ROOT, "src", "assets", "photos");
const MENU_FILE = path.join(DATA_DIR, "menu-data.json");
const SITE_FILE = path.join(DATA_DIR, "site-data.json");
const ADMIN_HTML = path.join(__dirname, "admin.html");

const PORT = Number(process.env.ADMIN_PORT || 4322);
const HOST = process.env.ADMIN_HOST || "127.0.0.1";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "nova2026";
const SESSION_SECRET = process.env.ADMIN_SECRET || crypto.randomBytes(32).toString("hex");
const COOKIE_NAME = "nova_admin_session";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".json": "application/json; charset=utf-8",
};

function sendJson(res, status, data, headers = {}) {
  const body = JSON.stringify(data);
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", ...headers });
  res.end(body);
}

function readBody(req, maxBytes = 15 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error("Payload too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function parseCookies(req) {
  const raw = req.headers.cookie || "";
  const out = {};
  for (const part of raw.split(";")) {
    const idx = part.indexOf("=");
    if (idx > 0) {
      out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return out;
}

function signToken(payload) {
  const sig = crypto.createHmac("sha256", SESSION_SECRET).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

function verifyToken(token) {
  if (!token || !token.includes(".")) return false;
  const idx = token.lastIndexOf(".");
  const payload = token.slice(0, idx);
  const sig = token.slice(idx + 1);
  const expected = crypto.createHmac("sha256", SESSION_SECRET).update(payload).digest("hex");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  const exp = Number(payload);
  return Number.isFinite(exp) && Date.now() < exp;
}

function isAuthed(req) {
  const cookies = parseCookies(req);
  return verifyToken(cookies[COOKIE_NAME]);
}

function listImages(dir, base = "") {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      results.push(...listImages(full, rel));
    } else if (/\.(jpe?g|png|webp)$/i.test(entry.name)) {
      results.push(rel.replace(/\\/g, "/"));
    }
  }
  return results.sort();
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://${HOST}:${PORT}`);
    const pathname = url.pathname;

    // Admin UI
    if (req.method === "GET" && pathname === "/") {
      const html = fs.readFileSync(ADMIN_HTML, "utf8");
      res.writeHead(200, { "Content-Type": MIME[".html"] });
      res.end(html);
      return;
    }

    // Serve local photo previews safely from src/assets/photos/
    if (req.method === "GET" && pathname.startsWith("/assets/")) {
      const rel = decodeURIComponent(pathname.slice("/assets/".length));
      const resolved = path.resolve(PHOTOS_DIR, rel);
      if (!resolved.startsWith(PHOTOS_DIR + path.sep) || !fs.existsSync(resolved)) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      const ext = path.extname(resolved).toLowerCase();
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
      fs.createReadStream(resolved).pipe(res);
      return;
    }

    // Auth endpoints
    if (req.method === "GET" && pathname === "/api/me") {
      sendJson(res, 200, { authenticated: isAuthed(req) });
      return;
    }

    if (req.method === "POST" && pathname === "/api/login") {
      const body = JSON.parse(await readBody(req));
      const pass = String(body.password || "");
      const a = Buffer.from(pass);
      const b = Buffer.from(ADMIN_PASSWORD);
      if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
        sendJson(res, 401, { error: "Invalid password" });
        return;
      }
      const token = signToken(String(Date.now() + 7 * 24 * 60 * 60 * 1000));
      sendJson(
        res,
        200,
        { ok: true },
        { "Set-Cookie": `${COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/` },
      );
      return;
    }

    if (req.method === "POST" && pathname === "/api/logout") {
      sendJson(res, 200, { ok: true }, { "Set-Cookie": `${COOKIE_NAME}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0` });
      return;
    }

    // Require auth for all admin API routes below
    if (!isAuthed(req)) {
      sendJson(res, 401, { error: "Unauthorized" });
      return;
    }

    if (req.method === "GET" && pathname === "/api/images") {
      sendJson(res, 200, { images: listImages(PHOTOS_DIR) });
      return;
    }

    if (req.method === "GET" && pathname === "/api/menu") {
      const data = JSON.parse(fs.readFileSync(MENU_FILE, "utf8"));
      sendJson(res, 200, data);
      return;
    }

    if (req.method === "PUT" && pathname === "/api/menu") {
      const payload = JSON.parse(await readBody(req));
      if (!Array.isArray(payload.categories)) {
        sendJson(res, 400, { error: "categories array is required" });
        return;
      }
      fs.writeFileSync(MENU_FILE, JSON.stringify(payload, null, 2));
      sendJson(res, 200, { ok: true });
      return;
    }

    if (req.method === "GET" && pathname === "/api/site") {
      const data = JSON.parse(fs.readFileSync(SITE_FILE, "utf8"));
      sendJson(res, 200, data);
      return;
    }

    if (req.method === "PUT" && pathname === "/api/site") {
      const payload = JSON.parse(await readBody(req));
      if (!payload || typeof payload.name !== "string") {
        sendJson(res, 400, { error: "Invalid site payload" });
        return;
      }
      fs.writeFileSync(SITE_FILE, JSON.stringify(payload, null, 2));
      sendJson(res, 200, { ok: true });
      return;
    }

    if (req.method === "POST" && pathname === "/api/upload") {
      const { filename, dataUrl } = JSON.parse(await readBody(req));
      const match = /^data:image\/(jpeg|jpg|png|webp);base64,(.+)$/i.exec(String(dataUrl || ""));
      if (!match) {
        sendJson(res, 400, { error: "Expected base64 image dataUrl (jpg, png, or webp)" });
        return;
      }
      const ext = match[1].toLowerCase() === "jpeg" ? "jpg" : match[1].toLowerCase();
      const base = path
        .basename(String(filename || "dish"), path.extname(String(filename || "")))
        .toLowerCase()
        .replace(/[^a-z0-9-_]+/g, "-")
        .replace(/^-+|-+$/g, "") || "dish";
      const targetName = `${base}-${Date.now().toString(36)}.${ext}`;
      const uploadDir = path.join(PHOTOS_DIR, "menu");
      fs.mkdirSync(uploadDir, { recursive: true });
      fs.writeFileSync(path.join(uploadDir, targetName), Buffer.from(match[2], "base64"));
      sendJson(res, 200, { imagePath: `menu/${targetName}` });
      return;
    }

    if (req.method === "POST" && pathname === "/api/build") {
      exec("npm run build", { cwd: ROOT, timeout: 180000 }, (err, stdout, stderr) => {
        if (err) {
          sendJson(res, 500, { ok: false, error: err.message, stdout, stderr });
          return;
        }
        sendJson(res, 200, { ok: true, stdout, stderr });
      });
      return;
    }

    sendJson(res, 404, { error: "Not found" });
  } catch (err) {
    sendJson(res, 500, { error: err instanceof Error ? err.message : "Server error" });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Nova Admin Backend running at http://${HOST}:${PORT}`);
});
