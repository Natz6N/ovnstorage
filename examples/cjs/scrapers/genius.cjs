/**
 * Example Scraper: GeniusScraper (genius)
 * Cara exec:
 *   node examples/cjs/scrapers/genius.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("genius", envConfig("genius"));
  const res = await client.search("Bohemian Rhapsody");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (2675 ms)
{
  "ok": false,
  "statusCode": 403,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Failed to search songs on Genius.",
    "details": {
      "statusCode": 403,
      "signature": "protection-challenge",
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 403,
    "sourceUrl": "https://genius.com/[redacted]",
    "fetchedAt": "2026-12-29T09:59:04.082Z",
    "durationMs": 194
  }
}
*/
