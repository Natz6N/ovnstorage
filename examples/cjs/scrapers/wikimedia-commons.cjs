/**
 * Example Scraper: WikimediaCommonsScraper (wikimedia-commons)
 * Cara exec:
 *   node examples/cjs/scrapers/wikimedia-commons.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("wikimedia-commons", envConfig("wikimedia-commons"));
  const res = await client.searchFiles("Borobudur");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (12226 ms)
{
  "ok": false,
  "statusCode": 429,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "MediaWiki search could not be completed.",
    "details": {
      "statusCode": 429,
      "retryable": true
    }
  },
  "meta": {
    "statusCode": 429,
    "sourceUrl": "https://commons.wikimedia.org/[redacted]",
    "fetchedAt": "2026-12-29T10:07:44.850Z",
    "durationMs": 11161
  }
}
*/
