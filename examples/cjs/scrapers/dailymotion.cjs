/**
 * Example Scraper: DailymotionScraper (dailymotion)
 * Cara exec:
 *   node examples/cjs/scrapers/dailymotion.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("dailymotion", envConfig("dailymotion"));
  const res = await client.download("https://www.dailymotion.com/video/x84sh87");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (2915 ms)
{
  "ok": false,
  "statusCode": 422,
  "data": null,
  "error": {
    "code": "DAILYMOTION_NO_MEDIA",
    "message": "No media items available for Dailymotion URL.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 422,
    "sourceUrl": "https://www.dailymotion.com/[redacted]",
    "fetchedAt": "2026-12-29T09:58:47.678Z",
    "durationMs": 232
  }
}
*/
