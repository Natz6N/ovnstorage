/**
 * Example Scraper: BpsScraper (bps)
 * Cara exec:
 *   node examples/cjs/scrapers/bps.cjs
 */
"use strict";

const { loadWsper, loadEnv, envConfig, formatOutput } = require("../_shared.cjs");

async function main() {
  loadEnv();
  const wsper = await loadWsper();
  
  const client = wsper.createScraper("bps", envConfig("bps"));
  const res = await client.getLatestTables();
  console.log(formatOutput(res));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

/*
=== RESPONSE TEST NYATA ===
Status: OK (4480 ms)
{
  "ok": true,
  "statusCode": 200,
  "data": [],
  "error": null,
  "meta": {
    "statusCode": 200,
    "sourceUrl": "https://www.bps.go.id/id/statistics-table",
    "fetchedAt": "2026-12-29T09:58:43.849Z",
    "durationMs": 1742
  }
}
*/
