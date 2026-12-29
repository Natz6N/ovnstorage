/**
 * Example Scraper: AnichinScraper (anichin)
 * Cara exec:
 *   node examples/cjs/scrapers/anichin.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("anichin", envConfig("anichin"));
  const res = await client.search("soul land");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (6918 ms)
{
  "ok": false,
  "statusCode": 503,
  "data": null,
  "error": {
    "code": "HTTP_REQUEST_FAILED",
    "message": "Failed to perform Anichin search.",
    "details": {
      "retryable": true
    }
  },
  "meta": {
    "statusCode": 503,
    "sourceUrl": "https://anichin.cafe/[redacted]",
    "fetchedAt": "2026-12-29T09:58:39.380Z",
    "durationMs": 3576
  }
}
*/
