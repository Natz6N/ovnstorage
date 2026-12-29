/**
 * Example Scraper: GetrendsScraper (getrends)
 * Cara exec:
 *   node examples/cjs/scrapers/getrends.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("getrends", envConfig("getrends"));
  const res = await client.getTrends("ID");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (3047 ms)
{
  "ok": false,
  "statusCode": 404,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Failed to fetch trends.",
    "details": {
      "statusCode": 404,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 404,
    "sourceUrl": "https://getdaytrends.com/[redacted]",
    "fetchedAt": "2026-12-29T09:59:04.596Z",
    "durationMs": 560
  }
}
*/
