/**
 * Example Scraper: WattpadScraper (wattpad)
 * Cara exec:
 *   node examples/cjs/scrapers/wattpad.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("wattpad", envConfig("wattpad"));
  const res = await client.searchWattpad("fantasy");
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (5819 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [],
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.wattpad.com/search/fantasy",
    "fetchedAt": "2026-12-29T10:00:13.520Z",
    "durationMs": 2611
  }
}
*/
