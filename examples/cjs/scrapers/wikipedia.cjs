/**
 * Example Scraper: WikipediaScraper (wikipedia)
 * Cara exec:
 *   node examples/cjs/scrapers/wikipedia.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("wikipedia", envConfig("wikipedia"));
  const res = await client.search("Indonesia", "id");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (14442 ms)
{
  "ok": false,
  "statusCode": 429,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Wikipedia search could not be completed.",
    "details": {
      "statusCode": 429,
      "retryable": true
    }
  },
  "meta": {
    "statusCode": 429,
    "sourceUrl": "https://id.wikipedia.org/[redacted]",
    "fetchedAt": "2026-12-29T10:00:23.436Z",
    "durationMs": 11424
  }
}
*/
