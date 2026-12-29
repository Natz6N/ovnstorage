/**
 * Example Scraper: KomikindoScraper (komikindo)
 * Cara exec:
 *   node examples/cjs/scrapers/komikindo.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("komikindo", envConfig("komikindo"));
  const res = await client.search("naruto");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (3140 ms)
{
  "ok": false,
  "statusCode": 503,
  "data": null,
  "error": {
    "code": "HTTP_REQUEST_FAILED",
    "message": "Komikindo search could not be completed.",
    "details": {
      "retryable": true
    }
  },
  "meta": {
    "statusCode": 503,
    "sourceUrl": "https://komikindo.ch/[redacted]",
    "fetchedAt": "2026-12-29T09:59:19.299Z",
    "durationMs": 735
  }
}
*/
