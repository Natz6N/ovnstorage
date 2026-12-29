/**
 * Example Scraper: RetatubeScraper (retatube)
 * Cara exec:
 *   node examples/cjs/scrapers/retatube.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("retatube", envConfig("retatube"));
  const res = await client.parseAio("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (4398 ms)
{
  "ok": false,
  "statusCode": 404,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Failed to parse media.",
    "details": {
      "statusCode": 404,
      "retryable": false
    }
  },
  "meta": {
    "statusCode": 404,
    "sourceUrl": "https://retatube.com/[redacted]",
    "fetchedAt": "2026-12-29T09:59:47.128Z",
    "durationMs": 606
  }
}
*/
