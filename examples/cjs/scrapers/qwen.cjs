/**
 * Example Scraper: QwenScraper (qwen)
 * Cara exec:
 *   node examples/cjs/scrapers/qwen.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("qwen", envConfig("qwen"));
  const res = await client.chat({ prompt: "Halo, balas 1 kata: siap" });
  console.log(formatOutput(res));
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (5186 ms)
{
  "ok": false,
  "statusCode": 401,
  "data": null,
  "error": {
    "code": "QWEN_AUTH_REQUIRED",
    "message": "Qwen Web unavailable.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 401,
    "sourceUrl": "https://chat.qwen.ai/[redacted]",
    "fetchedAt": "2026-12-29T10:07:24.607Z",
    "durationMs": 3104
  }
}
*/
