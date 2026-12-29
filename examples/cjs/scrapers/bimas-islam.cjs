/**
 * Example Scraper: BimasIslamScraper (bimas-islam)
 * Cara exec:
 *   node examples/cjs/scrapers/bimas-islam.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("bimas-islam", envConfig("bimas-islam"));
  const res = await client.getProvinces();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (3746 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [],
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://bimasislam.kemenag.go.id/jadwalshalat",
    "fetchedAt": "2026-12-29T09:58:41.222Z",
    "durationMs": 939
  }
}
*/
