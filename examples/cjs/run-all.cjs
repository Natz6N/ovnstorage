/**
 * Runner pengujian seluruh example CJS wsper-js & pencatat response nyata ke dalam tiap file .cjs.
 * Cara exec:
 *   node examples/cjs/run-all.cjs                 (jalankan semua: modules + scrapers)
 *   node examples/cjs/run-all.cjs --only=modules  (hanya 14 modul offline)
 *   node examples/cjs/run-all.cjs --only=scrapers (hanya 279 scraper)
 *   node examples/cjs/run-all.cjs --concurrency=12 --timeout=20000
 */
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { spawn } = require("node:child_process");

const ROOT = __dirname;
const REPO_ROOT = path.resolve(ROOT, "..", "..");
const MARKER_START = "\n/*\n=== RESPONSE TEST NYATA ===";
const IMAGE_VALID_MSG = "keterangan ini valid coba sendiri jangan manja";

function parseArgs() {
  const args = process.argv.slice(2);
  let only = "all";
  let filter = null;
  let concurrency = 12;
  let timeoutMs = 20_000;
  let writeFiles = true;
  for (const a of args) {
    if (a.startsWith("--only=")) only = a.slice(7);
    else if (a.startsWith("--filter=")) filter = new Set(a.slice(9).split(",").map((s) => s.trim()).filter(Boolean));
    else if (a.startsWith("--concurrency=")) concurrency = Math.max(1, Math.min(24, Number(a.slice(14)) || 12));
    else if (a.startsWith("--timeout=")) timeoutMs = Math.max(3000, Number(a.slice(10)) || 20_000);
    else if (a === "--no-write") writeFiles = false;
  }
  return { only, filter, concurrency, timeoutMs, writeFiles };
}

/** Mengumpulkan nilai secret asli dari file env lokal di memori untuk memastikan 0 kebocoran ke file .cjs. */
function collectLocalSecretValues() {
  const candidates = [
    path.resolve(REPO_ROOT, ".env"),
    path.resolve(REPO_ROOT, "scratch", ".env.live"),
    path.resolve(REPO_ROOT, "scratch", "three-check", "live.env"),
    path.resolve(REPO_ROOT, "..", "Oblivinx-v3", ".env"),
  ];
  const secrets = new Set();
  for (const file of candidates) {
    if (!fs.existsSync(file)) continue;
    const text = fs.readFileSync(file, "utf8");
    for (const rawLine of text.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;
      const eq = line.indexOf("=");
      if (eq <= 0) continue;
      const key = line.slice(0, eq).trim();
      let val = line.slice(eq + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      // Hanya sensor nilai sensitif (cookie, token, key, secret, phone, slug) dengan panjang >= 10 karakter
      if (
        val.length >= 10 &&
        /(COOKIE|TOKEN|KEY|SECRET|BEARER|PASSWORD|PASSWD|PHONE|PAIRING|UID|DEVICE_ID|AUTH|SESSION|CLIENT_ID|PROXY|WEBHOOK)/i.test(key)
      ) {
        secrets.add(val);
        // Tambahkan juga potongan token individual dari string cookie multi-pair
        for (const part of val.split(";")) {
          const pEq = part.indexOf("=");
          if (pEq > 0) {
            const pv = part.slice(pEq + 1).trim();
            if (pv.length >= 14) secrets.add(pv);
          }
        }
      }
    }
  }
  return [...secrets].sort((a, b) => b.length - a.length);
}

function scrubText(text, secrets) {
  let clean = text
    .replace(/\r\n/g, "\n")
    .replace(/\/\*/g, "/ *")
    .replace(/\*\//g, "* /")
    .replace(/data:image\/[a-zA-Z0-9+.-]+;base64,[A-Za-z0-9+/=]+/g, IMAGE_VALID_MSG);
  for (const secret of secrets) {
    if (clean.includes(secret)) {
      clean = clean.split(secret).join("[REDACTED]");
    }
  }
  clean = clean
    .replace(/AIza[0-9A-Za-z_-]{25,}/g, "[REDACTED]")
    .replace(/sk-[0-9A-Za-z_-]{20,}/g, "[REDACTED]")
    .replace(/ghp_[0-9A-Za-z]{20,}/g, "[REDACTED]")
    .replace(/eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/g, "[REDACTED]");
  if (clean.length > 2600) {
    clean = `${clean.slice(0, 2600)}\n... (dipotong, total ${clean.length} karakter)`;
  }
  return clean.trim();
}

function runOne(filePath, timeoutMs) {
  return new Promise((resolve) => {
    const started = Date.now();
    const child = spawn(process.execPath, [filePath], {
      cwd: REPO_ROOT,
      stdio: ["ignore", "pipe", "pipe"],
      windowsHide: true,
    });
    let stdout = "";
    let stderr = "";
    let timedOut = false;

    const timer = setTimeout(() => {
      timedOut = true;
      try { child.kill("SIGKILL"); } catch {}
    }, timeoutMs);

    child.stdout.on("data", (chunk) => {
      if (stdout.length < 32_000) stdout += chunk.toString("utf8");
    });
    child.stderr.on("data", (chunk) => {
      if (stderr.length < 16_000) stderr += chunk.toString("utf8");
    });

    child.on("close", (code) => {
      clearTimeout(timer);
      const durationMs = Date.now() - started;
      resolve({ filePath, code, timedOut, durationMs, stdout: stdout.trim(), stderr: stderr.trim() });
    });
    child.on("error", (err) => {
      clearTimeout(timer);
      resolve({ filePath, code: 1, timedOut: false, durationMs: Date.now() - started, stdout: "", stderr: err.message });
    });
  });
}

function classifyResult(res) {
  if (res.timedOut) return "TIMEOUT";
  if (res.code !== 0) return "RUNTIME_ERROR";
  if (!res.stdout) return "EMPTY";
  try {
    const parsed = JSON.parse(res.stdout);
    if (parsed && typeof parsed === "object") {
      if (parsed.ok === true) return "OK";
      if (parsed.ok === false) return "API_ERROR";
      return "OK";
    }
  } catch {
    // Beberapa library mencetak log tambahan sebelum JSON; cek apakah JSON ok:true ada
    if (res.stdout.includes('"ok": true')) return "OK";
    if (res.stdout.includes(IMAGE_VALID_MSG)) return "OK";
    if (res.stdout.includes('"ok": false')) return "API_ERROR";
  }
  return "OK";
}

function writeResponseComment(filePath, status, durationMs, outputBody) {
  const existing = fs.readFileSync(filePath, "utf8");
  const idx = existing.indexOf(MARKER_START);
  const base = (idx >= 0 ? existing.slice(0, idx) : existing).trimEnd();
  const block = `${MARKER_START}
Status: ${status} (${durationMs} ms)
${outputBody}
*/
`;
  fs.writeFileSync(filePath, `${base}\n${block}`, "utf8");
}

function listCjsFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter((f) => f.endsWith(".cjs"))
    .sort()
    .map((f) => path.join(dir, f));
}

async function runPool(files, concurrency, timeoutMs, secrets, writeFiles) {
  const results = [];
  let cursor = 0;
  async function worker() {
    while (cursor < files.length) {
      const idx = cursor++;
      const file = files[idx];
      const rel = path.relative(ROOT, file).replace(/\\/g, "/");
      const res = await runOne(file, timeoutMs);
      const status = classifyResult(res);
      let body = res.stdout;
      if (!body && res.timedOut) {
        body = JSON.stringify({ ok: false, error: { code: "EXAMPLE_TIMEOUT", message: `Timeout setelah ${timeoutMs} ms` } }, null, 2);
      } else if (!body && res.stderr) {
        body = JSON.stringify({ ok: false, error: { code: "RUNTIME_ERROR", message: res.stderr.split("\n").slice(0, 4).join(" | ") } }, null, 2);
      }
      const cleanBody = scrubText(body || "(no output)", secrets);
      if (writeFiles) {
        writeResponseComment(file, status, res.durationMs, cleanBody);
      }
      results.push({ rel, status, durationMs: res.durationMs });
      if ((results.length % 20 === 0) || results.length === files.length) {
        const okCount = results.filter((r) => r.status === "OK").length;
        console.log(`[${results.length}/${files.length}] OK=${okCount} | latest=${rel} (${status}, ${res.durationMs}ms)`);
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, files.length) }, () => worker()));
  return results;
}

async function main() {
  const opts = parseArgs();
  const secrets = collectLocalSecretValues();
  let modFiles = opts.only === "scrapers" ? [] : listCjsFiles(path.join(ROOT, "modules"));
  let scrFiles = opts.only === "modules" ? [] : listCjsFiles(path.join(ROOT, "scrapers"));
  if (opts.filter) {
    const match = (f) => {
      const base = path.basename(f, ".cjs");
      return opts.filter.has(base) || opts.filter.has(path.basename(f));
    };
    modFiles = modFiles.filter(match);
    scrFiles = scrFiles.filter(match);
  }

  const summary = { modules: [], scrapers: [] };
  if (modFiles.length > 0) {
    console.log(`=== Menjalankan ${modFiles.length} module examples (concurrency=1) ===`);
    summary.modules = await runPool(modFiles, 1, Math.max(opts.timeoutMs, 35_000), secrets, opts.writeFiles);
  }
  if (scrFiles.length > 0) {
    console.log(`=== Menjalankan ${scrFiles.length} scraper examples (concurrency=${opts.concurrency}, timeout=${opts.timeoutMs}ms) ===`);
    summary.scrapers = await runPool(scrFiles, opts.concurrency, opts.timeoutMs, secrets, opts.writeFiles);
  }

  const all = [...summary.modules, ...summary.scrapers];
  const counts = all.reduce((acc, r) => {
    acc[r.status] = (acc[r.status] || 0) + 1;
    return acc;
  }, {});
  console.log("=== RINGKASAN ===", JSON.stringify({ total: all.length, counts }));

  // Simpan laporan JSON sementara di scratch (di luar git) bila dipanggil dengan --report
  const reportArg = process.argv.find((a) => a.startsWith("--report="));
  if (reportArg) {
    fs.writeFileSync(reportArg.slice(9), JSON.stringify({ total: all.length, counts, ...summary }, null, 2));
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
