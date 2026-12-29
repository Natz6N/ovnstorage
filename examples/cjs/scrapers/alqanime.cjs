/**
 * Example Scraper: AlqAnimeScraper (alqanime)
 * Cara exec:
 *   node examples/cjs/scrapers/alqanime.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("alqanime", envConfig("alqanime"));
  const res = await client.search("naruto");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (5733 ms)
{
  "ok": false,
  "statusCode": 503,
  "data": null,
  "error": {
    "code": "HTTP_REQUEST_FAILED",
    "message": "Failed to perform AlqAnime search.",
    "details": {
      "retryable": true
    }
  },
  "meta": {
    "statusCode": 503,
    "sourceUrl": "https://alqanime.net/[redacted]",
    "fetchedAt": "2026-12-29T09:58:38.182Z",
    "durationMs": 2362
  }
}
*/
