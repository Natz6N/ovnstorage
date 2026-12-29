/**
 * Example Scraper: UnsplashScraper (unsplash)
 * Cara exec:
 *   node examples/cjs/scrapers/unsplash.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("unsplash", envConfig("unsplash"));
  const res = await client.searchPhotos("nature", 1, 5);
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (2940 ms)
{
  "ok": false,
  "statusCode": 403,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Failed to complete Unsplash search.",
    "details": {
      "statusCode": 403,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 403,
    "sourceUrl": "https://unsplash.com/[redacted]",
    "fetchedAt": "2026-12-29T10:07:32.630Z",
    "durationMs": 1757
  }
}
*/
