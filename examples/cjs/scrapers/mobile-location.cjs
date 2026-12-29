/**
 * Example Scraper: MobileLocationScraper (mobile-location)
 * Cara exec:
 *   node examples/cjs/scrapers/mobile-location.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("mobile-location", envConfig("mobile-location"));
  const res = await client.getTariffs();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (3755 ms)
{
  "ok": false,
  "statusCode": 422,
  "data": null,
  "error": {
    "code": "MOBILE_LOCATION_PARSE_FAILED",
    "message": "Failed to fetch tariff pricing.",
    "details": {
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 422,
    "sourceUrl": "https://mobile-location.com/[redacted]",
    "fetchedAt": "2026-12-29T10:07:03.711Z",
    "durationMs": 2373
  }
}
*/
