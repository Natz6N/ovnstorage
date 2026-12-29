/**
 * Example Scraper: HiwaifuScraper (hiwaifu)
 * Cara exec:
 *   node examples/cjs/scrapers/hiwaifu.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("hiwaifu", envConfig("hiwaifu"));
  const res = await client.getModels();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (1831 ms)
{
  "ok": false,
  "statusCode": 401,
  "data": null,
  "error": {
    "code": "HIWAIFU_AUTH_EXPIRED",
    "message": "Periksa kredensial dan izin akun.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 401,
    "sourceUrl": "https://api.hiwaifu.com/[redacted]",
    "fetchedAt": "2026-12-29T10:06:46.361Z",
    "durationMs": 605
  }
}
*/
