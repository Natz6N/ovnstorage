/**
 * Helper bersama untuk semua example CommonJS (.cjs) wsper-js.
 * - Memuat env secara lokal saat runtime (tanpa pernah menyimpan secret di kode).
 * - Memuat wsper-js dari dist lokal (jika di dalam repo) atau paket npm "wsper-js".
 * - Memformat output response, menyensor kredensial sensitif, dan mengganti gambar valid
 *   dengan: "keterangan ini valid coba sendiri jangan manja".
 */
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const IMAGE_VALID_MSG = "keterangan ini valid coba sendiri jangan manja";

const SECRET_KEY_RE =
  /(cookie|token|secret|apikey|api_key|authorization|bearer|password|passwd|csrf|ct0|auth_token|private_?key|set-cookie|x-api-key|servicetoken|session_?token|access_?token|refresh_?token)/i;

const SECRET_VALUE_RES = [
  /AIza[0-9A-Za-z_-]{25,}/g,
  /sk-[0-9A-Za-z_-]{20,}/g,
  /ghp_[0-9A-Za-z]{20,}/g,
  /eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/g,
  /(?:sessionid|auth_token|csrftoken|ct0|__Secure-[^=]+)=[^;\s"']+/gi,
];

let envLoaded = false;
let wsperPromise = null;

function parseEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) continue;
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined || process.env[key] === "") {
      process.env[key] = val;
    }
  }
}

/**
 * Memuat variabel environment dari berkas lokal bila tersedia:
 * 1. .env di folder kerja saat ini
 * 2. scratch/.env.live & scratch/three-check/live.env (repo wsper-js)
 * 3. ../Oblivinx-v3/.env (repo bot Oblivinx-v3)
 */
function loadEnv() {
  if (envLoaded) return;
  envLoaded = true;
  const repoRoot = path.resolve(__dirname, "..", "..");
  const candidates = [
    path.resolve(process.cwd(), ".env"),
    path.resolve(repoRoot, ".env"),
    path.resolve(repoRoot, "scratch", ".env.live"),
    path.resolve(repoRoot, "scratch", "three-check", "live.env"),
    path.resolve(repoRoot, "..", "Oblivinx-v3", ".env"),
  ];
  for (const candidate of candidates) {
    try {
      parseEnvFile(candidate);
    } catch {
      // Abaikan bila berkas env lokal tidak tersedia pada mesin pengguna lain.
    }
  }
}

/** Memuat modul ESM wsper-js dari dalam CommonJS (.cjs). */
async function loadWsper() {
  if (!wsperPromise) {
    const localDist = path.resolve(__dirname, "..", "..", "dist", "index.js");
    if (fs.existsSync(localDist)) {
      wsperPromise = import(pathToFileURL(localDist).href);
    } else {
      wsperPromise = import("wsper-js");
    }
  }
  return wsperPromise;
}

/** Memeriksa apakah Buffer adalah gambar/media valid berdasarkan magic bytes. */
function isValidImageBuffer(buf) {
  if (!Buffer.isBuffer(buf) && !(buf instanceof Uint8Array)) return false;
  const b = Buffer.isBuffer(buf) ? buf : Buffer.from(buf);
  if (b.length < 12) return false;
  const hex4 = b.subarray(0, 4).toString("hex");
  const ascii4 = b.subarray(0, 4).toString("ascii");
  const ascii6 = b.subarray(0, 6).toString("ascii");
  if (hex4 === "89504e47") return true; // PNG
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return true; // JPEG
  if (ascii4 === "RIFF" && b.subarray(8, 12).toString("ascii") === "WEBP") return true; // WebP
  if (ascii6 === "GIF87a" || ascii6 === "GIF89a") return true; // GIF
  if (b.subarray(0, 2).toString("ascii") === "BM") return true; // BMP
  if (b.subarray(4, 8).toString("ascii") === "ftyp") return true; // MP4 / AVIF / HEIC
  const head = b.subarray(0, 64).toString("utf8").trimStart();
  if (head.startsWith("<svg") || head.startsWith("<?xml")) return true; // SVG
  return false;
}

/** Validasi hasil gambar buffer: bila valid kembalikan pesan standar, bila gagal lempar error. */
function markImageResult(buf, label) {
  if (!isValidImageBuffer(buf)) {
    throw new Error(`Output gambar tidak valid untuk ${label || "buffer"}`);
  }
  return IMAGE_VALID_MSG;
}

function scrubString(str) {
  if (str.startsWith("data:image/")) return IMAGE_VALID_MSG;
  let clean = str;
  for (const re of SECRET_VALUE_RES) {
    clean = clean.replace(re, "[REDACTED]");
  }
  if (clean.length > 260) {
    return `${clean.slice(0, 260)}... (${clean.length} chars)`;
  }
  return clean;
}

function sanitizeValue(val, depth = 0, seen = new WeakSet()) {
  if (val === null || val === undefined) return val;
  if (typeof val === "boolean" || typeof val === "number") return val;
  if (typeof val === "bigint") return val.toString();
  if (typeof val === "string") return scrubString(val);
  if (Buffer.isBuffer(val) || val instanceof Uint8Array) {
    const b = Buffer.isBuffer(val) ? val : Buffer.from(val);
    if (isValidImageBuffer(b)) return IMAGE_VALID_MSG;
    return `<Binary Buffer ${b.length} bytes>`;
  }
  if (val instanceof Date) return val.toISOString();
  if (val instanceof Error) return { name: val.name, message: scrubString(val.message) };
  if (depth >= 5) return "[MaxDepth]";
  if (typeof val !== "object") return String(val);
  if (seen.has(val)) return "[Circular]";
  seen.add(val);

  if (val.type === "Buffer" && Array.isArray(val.data)) {
    const b = Buffer.from(val.data.slice(0, 64));
    if (isValidImageBuffer(b)) return IMAGE_VALID_MSG;
    return `<Binary Buffer ${val.data.length} bytes>`;
  }

  if (Array.isArray(val)) {
    const limit = 3;
    const out = val.slice(0, limit).map((item) => sanitizeValue(item, depth + 1, seen));
    if (val.length > limit) out.push(`... (+${val.length - limit} item lainnya)`);
    return out;
  }

  const out = {};
  const entries = Object.entries(val);
  const maxKeys = 24;
  for (const [k, v] of entries.slice(0, maxKeys)) {
    if (SECRET_KEY_RE.test(k)) {
      out[k] = "[REDACTED]";
      continue;
    }
    out[k] = sanitizeValue(v, depth + 1, seen);
  }
  if (entries.length > maxKeys) {
    out._truncatedKeys = `+${entries.length - maxKeys} field lainnya`;
  }
  return out;
}

/** Memformat objek hasil menjadi JSON ringkas yang aman dari secret dan biner mentah. */
function formatOutput(value) {
  return JSON.stringify(sanitizeValue(value), null, 2);
}

/** Mengambil opsi kredensial runtime dari process.env untuk adapter tertentu tanpa hardcode secret. */
function envConfig(adapter) {
  loadEnv();
  const e = process.env;
  const pick = (obj) => {
    const res = {};
    for (const [k, v] of Object.entries(obj)) {
      if (v !== undefined && v !== null && String(v).trim() !== "") res[k] = v;
    }
    return res;
  };
  const creds = (obj) => {
    const c = pick(obj);
    return Object.keys(c).length > 0 ? { credentials: c } : {};
  };
  switch (adapter) {
    case "instagram": return creds({ cookie: e.WSPER_INSTAGRAM_COOKIE });
    case "facebook": return creds({ cookie: e.WSPER_FACEBOOK_COOKIE });
    case "threads": return creds({ cookie: e.WSPER_THREADS_COOKIE });
    case "twitter": return creds({ cookie: e.WSPER_TWITTER_COOKIE });
    case "pinterest": return creds({ cookie: e.WSPER_PINTEREST_COOKIE });
    case "tiktok": return creds({ cookie: e.WSPER_TIKTOK_COOKIE });
    case "bilibili": return creds({ cookie: e.WSPER_BILIBILI_COOKIE });
    case "terabox": return creds({ cookie: e.WSPER_TERABOX_COOKIE });
    case "pixiv": return creds({ cookie: e.WSPER_PIXIV_COOKIE });
    case "youtube": {
      const repoRoot = path.resolve(__dirname, "..", "..");
      let cookiesPath;
      if (e.WSPER_YOUTUBE_COOKIES_PATH) {
        const direct = path.resolve(process.cwd(), e.WSPER_YOUTUBE_COOKIES_PATH);
        const sibling = path.resolve(repoRoot, "..", "Oblivinx-v3", e.WSPER_YOUTUBE_COOKIES_PATH);
        if (fs.existsSync(direct)) cookiesPath = direct;
        else if (fs.existsSync(sibling)) cookiesPath = sibling;
      }
      return pick({ cookie: e.WSPER_YOUTUBE_COOKIE, cookiesPath, ytdlpPath: e.WSPER_YTDLP_PATH });
    }
    case "spotify": {
      if (e.WSPER_SPOTIFY_CLIENT_ID && e.WSPER_SPOTIFY_CLIENT_SECRET) {
        return {
          spotifyCredentials: pick({
            clientId: e.WSPER_SPOTIFY_CLIENT_ID,
            clientSecret: e.WSPER_SPOTIFY_CLIENT_SECRET,
            callbackUrl: e.WSPER_SPOTIFY_CALLBACK_URL,
            market: e.WSPER_SPOTIFY_MARKET || "ID",
          }),
        };
      }
      return {};
    }
    case "cai": return creds({ bearerToken: e.WSPER_CAI_TOKEN });
    case "deepseek": return creds({ cookie: e.WSPER_DEEPSEEK_COOKIE, bearerToken: e.WSPER_DEEPSEEK_TOKEN || e.DEEPSEEK_API_KEY });
    case "deepai": return creds({ apiKey: e.WSPER_DEEPAI_API_KEY || e.DEEPAI_API_KEY });
    case "dreemy": return creds({ cookie: e.WSPER_DREEMY_COOKIE, bearerToken: e.WSPER_DREEMY_TOKEN });
    case "dreamina": return creds({ cookie: e.WSPER_DREAMINA_COOKIE, bearerToken: e.WSPER_DREAMINA_TOKEN });
    case "spicychat": return creds({ bearerToken: e.WSPER_SPICYCHAT_TOKEN });
    case "qwen": return creds({ cookie: e.WSPER_QWEN_COOKIE || e.QWEN_COOKIE });
    case "zai": return creds({ cookie: e.ZAI_COOKIE, bearerToken: e.ZAI_TOKEN });
    case "xiaomi-mimo": return creds({ cookie: e.xiaomichatbot_serviceToken });
    case "gemini": {
      if (e.GEMINI_API_KEY) return { transport: { kind: "api", apiKey: e.GEMINI_API_KEY } };
      return creds({ cookie: e.WSPER_GEMINI_COOKIE });
    }
    case "removebg":
    case "removebg-v2": return creds({ apiKey: e.REMOVEBG_API_KEY });
    case "folk": return creds({ cookie: e.FOLK_COOKIE });
    case "lizlis": return creds({ bearerToken: e.LIZLIS_BEARER_TOKEN });
    case "nariyume": return creds({ bearerToken: e.NARIYUME_BEARER_TOKEN });
    case "telegai": return creds({ cookie: e.TELEGAI_COOKIE });
    case "hiwaifu": return pick({
      token: e.HIWAIFU_TOKEN || e.hiwaifu_bearer,
      uid: e.HIWAIFU_UID,
      deviceId: e.HIWAIFU_DEVICE_ID,
    });
    case "nhentai": return creds({ apiKey: e.NHENTAI_API_KEY, cookie: e.NHENTAI_COOKIE });
    case "pixibb": return creds({ cookie: e.PIXIBB_COOKIE, userAgent: e.PIXIBB_USER_AGENT });
    case "allthebabes": return creds({ cookie: e.ALLTHEBABES_COOKIE, userAgent: e.ALLTHEBABES_USER_AGENT });
    case "galleryepic": return creds({ cookie: e.GALLERYEPIC_COOKIE, userAgent: e.GALLERYEPIC_USER_AGENT });
    default: return {};
  }
}

module.exports = {
  IMAGE_VALID_MSG,
  loadEnv,
  loadWsper,
  isValidImageBuffer,
  markImageResult,
  sanitizeValue,
  formatOutput,
  envConfig,
};
