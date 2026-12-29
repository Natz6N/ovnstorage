/**
 * Example Scraper: IkiruMangaScraper (ikiru-manga)
 * Cara exec:
 *   node examples/cjs/scrapers/ikiru-manga.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("ikiru-manga", envConfig("ikiru-manga"));
  const res = await client.search("one piece");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (4117 ms)
{
  "ok": false,
  "statusCode": 503,
  "data": null,
  "error": {
    "code": "HTTP_REQUEST_FAILED",
    "message": "IkiruManga search could not be completed.",
    "details": {
      "retryable": true
    }
  },
  "meta": {
    "statusCode": 503,
    "sourceUrl": "https://02.ikiru.wtf/[redacted]",
    "fetchedAt": "2026-12-29T09:59:13.188Z",
    "durationMs": 1462
  }
}
*/
