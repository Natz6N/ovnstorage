/**
 * Example Scraper: DrakorScraper (drakor)
 * Cara exec:
 *   node examples/cjs/scrapers/drakor.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("drakor", envConfig("drakor"));
  const res = await client.search("goblin");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: API_ERROR (3806 ms)
{
  "ok": false,
  "statusCode": 503,
  "data": null,
  "error": {
    "code": "HTTP_REQUEST_FAILED",
    "message": "Drakor search could not be completed.",
    "details": {
      "retryable": true
    }
  },
  "meta": {
    "statusCode": 503,
    "sourceUrl": "https://drakorkita30.kita.baby/[redacted]",
    "fetchedAt": "2026-12-29T09:58:56.503Z",
    "durationMs": 1685
  }
}
*/
