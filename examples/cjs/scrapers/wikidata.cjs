/**
 * Example Scraper: WikidataScraper (wikidata)
 * Cara exec:
 *   node examples/cjs/scrapers/wikidata.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("wikidata", envConfig("wikidata"));
  const res = await client.searchEntities("Indonesia");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (11993 ms)
{
  "ok": false,
  "statusCode": 429,
  "data": null,
  "error": {
    "code": "HTTP_STATUS_ERROR",
    "message": "Wikidata entity search could not be completed.",
    "details": {
      "statusCode": 429,
      "retryable": true
    }
  },
  "meta": {
    "statusCode": 429,
    "sourceUrl": "https://www.wikidata.org/[redacted]",
    "fetchedAt": "2026-12-29T10:07:43.142Z",
    "durationMs": 10835
  }
}
*/
