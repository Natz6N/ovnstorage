/**
 * Example Scraper: RednoteScraper (rednote)
 * Cara exec:
 *   node examples/cjs/scrapers/rednote.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("rednote", envConfig("rednote"));
  const res = await client.download("https://www.xiaohongshu.com/explore/000000000000000000000000");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (3495 ms)
{
  "ok": false,
  "statusCode": 400,
  "data": null,
  "error": {
    "code": "REDNOTE_NOTE_UNAVAILABLE",
    "message": "Failed to download RedNote media.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 400,
    "sourceUrl": "https://www.xiaohongshu.com/[redacted]",
    "fetchedAt": "2026-12-29T09:59:43.408Z",
    "durationMs": 955
  }
}
*/
